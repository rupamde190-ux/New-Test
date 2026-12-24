import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);

    await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TPL@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('4DF892524');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto(
    'https://dev.purplrp.com/#/main/general/setup/project/list'
  );


  await page.getByText('Create New', { exact: true }).click();

//   await page.getByRole('combobox', { name: 'Please Select Company' }).click();
// await page.getByRole('option', { name: 'TexMaCo. Pvt. Ltd' }).click();

  await page.locator('input[placeholder="Project Name"]').fill('CRC Micro'); 
    await page .locator('input[placeholder="Project ID"]') .fill("test ID 1");

  await page.getByPlaceholder('Please Select Project Status').click();

await page
  .getByRole('option', { name: 'Awarded', exact: true })
  .click();

// ==============================
// Start Date
// ==============================

const startDate = page.locator('#startDate input');

await expect(startDate).toBeVisible({ timeout: 10000 });

await startDate.click();

// Jump straight to April with the month picker (works whatever month it opens on)
const startCalendar = page.getByRole('dialog', { name: 'Choose Date' });
await startCalendar.getByRole('button', { name: 'Choose Month' }).click();
await startCalendar.locator('.p-monthpicker-month', { hasText: 'Apr' }).click();
await startCalendar
  .locator('td:not(.p-datepicker-other-month)')
  .getByText('1', { exact: true })
  .click();

// The field shows dates as DD-Mon-YYYY
await expect(startDate).toHaveValue('01-Apr-2026');
await page.getByRole('button', { name: 'Save' }).click();
})