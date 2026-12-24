import { test, expect } from '@playwright/test';

test('EB', async ({ page }) => {
    await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TexIndia@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('D03168AE6');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

await page.goto('https://dev.purplrp.com/#/main/general/setup/designation/list');

await page.getByRole('button', { name: /\+?\s*Add/i }).click();  

await page.getByPlaceholder('Designation Name', { exact: true }).last().fill('Sales Associate');

// ==============================
// EFFECTIVE FROM
// ==============================

const effectiveFrom = page
  .getByPlaceholder('Effective From Date', { exact: true })
  .last();

await expect(effectiveFrom).toBeVisible({ timeout: 10000 });

await effectiveFrom.click();

// ==============================
// CALENDAR
// ==============================

const calendar = page.locator('.p-datepicker').last();

await expect(calendar).toBeVisible({ timeout: 10000 });

const previousMonth = calendar.locator('.p-datepicker-prev');

await expect(previousMonth).toBeVisible({ timeout: 10000 });

// September 2026 → April 2025
for (let i = 0; i < 17; i++) {
  await previousMonth.click();
}

// Select 1 April 2025
await calendar
  .locator('td:not(.p-datepicker-other-month)')
  .getByText('1', { exact: true })
  .click();

// ==============================
// VERIFY
// ==============================

await expect(effectiveFrom).toHaveValue('01/04/2025');

// ==============================
// SAVE
// ==============================

await page.getByRole('button', {name: 'Save',exact: true}).click();
})