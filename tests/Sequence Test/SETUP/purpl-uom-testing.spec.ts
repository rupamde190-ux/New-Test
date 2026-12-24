import { test, expect } from '@playwright/test';
import { readTable, toBool } from '/../utils/excelReader.ts';

// Read Excel data
const uomRows = readTable('UOM', 3);
const conversionRows = readTable('UOM', 9);



// Get TC01 data
const uom = uomRows.find((row: any) => String(row.TestID).trim() === 'TC01');

const conversion1 = conversionRows.find(
    (row: any) => String(row.TestID).trim() === 'TC01' && String(row.SecondaryUnit).trim() === 'Gram'
);

const conversion2 = conversionRows.find(
    (row: any) => String(row.TestID).trim() === 'TC01' && String(row.SecondaryUnit).trim() === 'Pound'
);

if (!uom || !conversion1 || !conversion2) {
    throw new Error('Required UOM Excel data not found');
}

test('Create UOM with conversions', async ({ page }) => {

    test.setTimeout(120000);

    // Login
    await page.goto('https://dev.purplrp.com/#/login');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).first().fill('rupamde190+TPL@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Password' }).first().fill('4DF892524');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('**/main/**', { timeout: 60000 });

    // Navigate to UOM
    await page.goto('https://dev.purplrp.com/#/main/general/setup/uom/list');
    await page.getByText('Create New', { exact: true }).click();

    await expect(page.getByPlaceholder('UOM Name')).toBeVisible({ timeout: 15000 });

    // Main UOM details
    await page.getByPlaceholder('UOM Name').fill(String(uom.UOMName));
    await page.getByPlaceholder('Abbreviation').first().fill(String(uom.Abbreviation));

    const switches = page.locator('p-inputswitch, p-toggleswitch');
    await expect(switches.first()).toBeVisible({ timeout: 15000 });

    // UOM Active
    if (await switches.nth(0).locator('input[role="switch"]').isChecked() !== toBool(uom.Active)) {
        await switches.nth(0).click();
    }

    // Add button: matched by visible text, not by ARIA role
    const addButton = page
        .locator('button:has-text("Add"), p-button:has-text("Add"), [role="button"]:has-text("Add")')
        .filter({ hasText: /^\s*Add\s*$/ })
        .first();

    // ---------------- First Conversion: Gram ----------------

    await expect(addButton).toBeVisible({ timeout: 15000 });
    await addButton.click();

    await expect(page.getByPlaceholder('Secondary Unit').nth(0)).toBeVisible({ timeout: 10000 });
    await expect(switches).toHaveCount(3, { timeout: 10000 });

    await page.getByPlaceholder('Secondary Unit').nth(0).fill(String(conversion1.SecondaryUnit));
    await page.getByPlaceholder('Abbreviation').nth(1).fill(String(conversion1.Abbreviation));
    await page.locator('p-inputnumber[placeholder="Conversion Rate"] input').nth(0).fill(String(conversion1.ConversionRate));
    await page.keyboard.press('Tab');

    // Gram Standard Conversion
    if (await switches.nth(1).locator('input[role="switch"]').isChecked() !== toBool(conversion1.StandardConversion)) {
        await switches.nth(1).click();
    }

    // Gram Active
    if (await switches.nth(2).locator('input[role="switch"]').isChecked() !== toBool(conversion1.Active)) {
        await switches.nth(2).click();
    }

    // ---------------- Second Conversion: Pound ----------------

    await expect(addButton).toBeVisible({ timeout: 10000 });
    await addButton.click();

    await expect(page.getByPlaceholder('Secondary Unit').nth(1)).toBeVisible({ timeout: 10000 });
    await expect(switches).toHaveCount(5, { timeout: 10000 });

    await page.getByPlaceholder('Secondary Unit').nth(1).fill(String(conversion2.SecondaryUnit));
    await page.getByPlaceholder('Abbreviation').nth(2).fill(String(conversion2.Abbreviation));
    await page.locator('p-inputnumber[placeholder="Conversion Rate"] input').nth(1).fill(String(conversion2.ConversionRate));
    await page.keyboard.press('Tab');

    // Pound Standard Conversion
    if (await switches.nth(3).locator('input[role="switch"]').isChecked() !== toBool(conversion2.StandardConversion)) {
        await switches.nth(3).click();
    }

    // Pound Active
    if (await switches.nth(4).locator('input[role="switch"]').isChecked() !== toBool(conversion2.Active)) {
        await switches.nth(4).click();
    }

    // // Save UOM
    // await page.getByRole('button', { name: 'Save' }).click();

    // await expect(page.getByText(/saved successfully/i)).toBeVisible({ timeout: 15000 });

    
});