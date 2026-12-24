import { test, Page } from '@playwright/test';
import { readCsv } from '../../../../utils/CSVReader';

// One field per CSV column
type PrRow = {
    testName: string;
    prDay: string;
    department: string;
    location: string;
    prType: string;
    priority: string;
    itemCode: string;
    quantity: string;
    estimatedRate: string;
    needByDay: string;
};

type LineItem = Pick<PrRow, 'itemCode' | 'quantity' | 'estimatedRate' | 'needByDay'>;
type PrCase = PrRow & { lines: LineItem[] };

// A row with a testName starts a new PR; following rows with a blank testName
// are extra line items for that same PR.
function groupPrRows(rows: PrRow[]): PrCase[] {
    const cases: PrCase[] = [];
    for (const row of rows) {
        const line: LineItem = {
            itemCode: row.itemCode,
            quantity: row.quantity,
            estimatedRate: row.estimatedRate,
            needByDay: row.needByDay,
        };
        if (row.testName.trim()) {
            cases.push({ ...row, lines: [line] });
        } else if (cases.length) {
            cases[cases.length - 1].lines.push(line);
        } else {
            throw new Error('pr-data.csv: first row must have a testName');
        }
    }
    return cases;
}

const prData = groupPrRows(readCsv<PrRow>('pr-data.csv'));

// ---------- helpers ----------

// Picks a day in the open calendar, ignoring greyed-out days from the previous/next month
async function pickDay(page: Page, day: string) {
    await page
        .locator('.p-datepicker-calendar td:not(.p-datepicker-other-month)')
        .getByText(day, { exact: true })
        .click();
}

// Opens a dropdown by its placeholder and selects an option
async function selectDropdown(page: Page, placeholder: string, option: string) {
    await page.getByPlaceholder(placeholder).click();
    await page.getByRole('option', { name: option }).click();
}

// ---------- tests: one test per CSV row ----------

for (const row of prData) {
    test(`PR - ${row.testName}`, async ({ page }) => {
        test.setTimeout(120000);

        // Login
        await page.goto('https://dev.purplrp.com/#/login');
        await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+sonu@gmail.com');
        await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('32AE49BD1');
        await page.getByRole('button', { name: 'Sign In' }).click();
        await page.waitForURL('**/main/**', { timeout: 60000 });
        await page.waitForLoadState('networkidle');

        // PR page
        await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchases-requisition/list');
        await page.getByText('Create New', { exact: true }).click();

        // Header
        await page.locator('#PickerPrDate input').click();
        await pickDay(page, row.prDay);

        // Business unit is still fixed (not in the CSV yet)
        await page.getByRole('combobox', { name: 'Biogas HO_OU' }).click();
        await page.locator('#prBusinessUnit_1').click();

        await selectDropdown(page, 'Please Select a Department', row.department);
        await selectDropdown(page, 'Please Select a Location', row.location);
        await selectDropdown(page, 'Please Select PR Type', row.prType);
        await selectDropdown(page, 'Please Select Priority', row.priority);

        // Line items: one "Add" per CSV line; .last() targets the newly added row
        for (const item of row.lines) {
            await page.getByRole('button', { name: /\+?\s*Add/i }).click();

            await page.getByRole('combobox', { name: 'Please Select Item Code' }).last().click();
            await page.getByRole('option', { name: item.itemCode }).click();

            await page.getByRole('spinbutton', { name: 'Quantity' }).last().fill(item.quantity);
            await page.getByRole('spinbutton', { name: 'Estimated Rate' }).last().fill(item.estimatedRate);

            const line = page.locator('p-table tbody tr').last();
            await line.locator('p-calendar input').click();
            await pickDay(page, item.needByDay);
        }

        // Save and approve
        await page.getByRole('button', { name: 'Save' }).click();
        await page.waitForLoadState('networkidle');
        await page.locator('p-table tbody tr').first().click();
        await page.getByRole('button', { name: 'Self Approval' }).click();
        
    });
}