import { test, Page } from '@playwright/test';
import { readCsv } from '../../../utils/CSVReader';
import { selectLovByText, selectLovFirstMatch } from '../../../utils/helpers';

// One field per CSV column
type PrRow = {
    testName: string;
    prDay: string;
    businessUnit: string;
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
            throw new Error('PURPL-pr-data.csv: first row must have a testName');
        }
    }
    return cases;
}

const prData = groupPrRows(readCsv<PrRow>('PURPL-pr-data.csv'));

// ---------- helpers ----------

// Picks a day in the open calendar, ignoring greyed-out days from the previous/next month
async function pickDay(page: Page, day: string) {
    await page
        .locator('.p-datepicker-calendar td:not(.p-datepicker-other-month)')
        .getByText(day, { exact: true })
        .click();
}

// ---------- tests: one test per CSV row ----------

for (const row of prData) {
    test(`PR - ${row.testName}`, async ({ page }) => {
        test.setTimeout(1200000);   

        // Login
        await page.goto('https://dev.purplrp.com/#/login');
        await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+OPEN@gmail.com');
        await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('A0F909F07');
        await page.getByRole('button', { name: 'Sign In' }).click();
        await page.waitForURL('**/main/**', { timeout: 60000 });
        await page.waitForLoadState('networkidle');

        // // PR page
        // await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchases-requisition/list');
        // await page.getByText('Create New', { exact: true }).click();

        // // Header
        // await page.locator('#PickerPrDate input').click();
        // await pickDay(page, row.prDay);

        // // LOVs from the CSV, picked by their text; a blank cell keeps the page's default
        // await selectLovByText(page, page.getByPlaceholder('Please Select Business Unit'), row.businessUnit);
        // await selectLovByText(page, page.getByPlaceholder('Please Select a Department'), row.department);
        // await selectLovByText(page, page.getByPlaceholder('Please Select a Location'), row.location);
        // await selectLovByText(page, page.getByPlaceholder('Please Select PR Type'), row.prType);
        // await selectLovByText(page, page.getByPlaceholder('Please Select Priority'), row.priority);

        // // Line items: one "Add" per CSV line; .last() targets the newly added row
        // for (const [i, item] of row.lines.entries()) {
        //     await page.getByRole('button', { name: /\+?\s*Add/i }).click();

        //     // Item code: search the CSV value, then pick the first result (#itemCode{row}_0)
        //     await selectLovFirstMatch(
        //         page,
        //         page.getByRole('combobox', { name: 'Please Select Item Code' }).last(),
        //         item.itemCode,
        //         `#itemCode${i}_0`,);


        //     await page.getByRole('spinbutton', { name: 'Quantity' }).last().fill(item.quantity);
        //     await page.getByRole('spinbutton', { name: 'Estimated Rate' }).last().fill(item.estimatedRate);

        //     const line = page.locator('p-table tbody tr').last();
        //     await line.locator('p-calendar input').click();
        //     await pickDay(page, item.needByDay);
        // }

        // // Save and approve
        // await page.getByRole('button', { name: 'Save' }).click();
        // await page.waitForLoadState('networkidle');
        // await page.locator('p-table tbody tr').first().click();
        // await page.getByRole('button', { name: 'Self Approval' }).click();

        // // auto create rfq-po
        // await page.goto('https://dev.purplrp.com/#/main/procure/transaction/create-rfq-po/list');

        // // Wait for the PO toggle instead of a fixed 20s sleep
        // await page.locator('#checkactivepo3 > .p-inputswitch > .p-inputswitch-slider').click();
        
        // await page.locator('.ng-tns-c1685646730-101.p-calendar').click();
        // await page.getByText('22').click();

        // await page.locator('#supplier3').click();
        // await page.getByRole('searchbox').fill('gala');
        // await page.locator('#supplier3_0').click();
        // await page.getByRole('button', { name: 'Create PO' }).click();

        ///-----------------------PO
        
  // PO list
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchase-order/list');
  const poRow = page.locator('p-table tbody tr').first(); 

  await poRow.click();  

  // Wait for success toast to disappear
  const toast = page.locator('.toast-content');
  await toast.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});

  // Now click Edit
    await page.getByRole('button', { name: 'Edit' }).click();
  // Don't rely only on networkidle
  await page.waitForTimeout(1000);  

 ///--------- Checkbox
  await page.locator('.p-checkbox-box').click();

  // Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Wait for save to finish
  await page.waitForTimeout(1500);  

  // PO list again
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchase-order/list');  
  const savedRow = page.locator('p-table tbody tr').first();  
 
  await savedRow.click(); 
  await page.waitForTimeout(1500);  

  // Self Approval
  const selfApprovalBtn = page.getByRole('button', {name: 'Self Approval'}); 
  await selfApprovalBtn.click();

  // PO list again
  await page.goto('https://dev.purplrp.com/#/main/procure/transaction/purchase-order/list');  
  const savedRow2 = page.locator('p-table tbody tr').first();  
  await savedRow2.click(); 
  await page.waitForTimeout(1500);

  // Click Goods Received Notes button
  const grnBtn = page.getByRole('button', { name: 'Goods Received Notes' });
  await grnBtn.click();

  // ✅ wait for the date picker dialog to appear
  await page.getByRole('dialog').getByRole('combobox', { name: 'PO Date' }).click();
    await page.getByRole('gridcell', { name: '31' }).click();

  // ✅ click Ok button in the dialog
  const okBtn = page.getByRole('button', { name: 'Ok' });await okBtn.click();

  await page.waitForLoadState('networkidle');

  await page.getByPlaceholder('Vehicle Number').fill('WB 1234');
  await page.getByPlaceholder('E-way Bill Number').fill('5678');
  await page.getByPlaceholder('Please Select Mode Of Transport').click();
  await page.getByRole('option', { name: 'Road' }).click();

  const lineRow = page.locator('p-table tbody tr').first();
  await lineRow.locator('p-inputSwitch').first().locator('.p-inputswitch').click();
  await lineRow.getByPlaceholder('Select Sub-Inventory').click();
  await expect(page.getByRole('option', { name: 'Raw Materials' }));
  await page.getByRole('option', { name: 'Raw Materials' }).click();
  await lineRow.getByRole('spinbutton', { name: 'Receive QTY' }).fill('450');

  await page.getByRole('button', { name: 'Submit' }).click();




    });
}

