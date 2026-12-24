// Doc-Seq + Currency

import { test, expect } from '@playwright/test';

test('Employee Grade + Document Sequence + Currency + Sign Out', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TPL@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('4DF892524');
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

// date
    await page.locator('#activeDate4').getByRole('combobox', { name: 'Effective From Date' }).click();
    await page.getByRole('button', { name: 'Choose Month' }).click();
    await page.getByText('Apr').click();
    await page.getByText('1').nth(2).click();


// ==============================
// SAVE
// ==============================

await page.getByRole('button', {name: 'Save',exact: true}).click();

  // ---------------- Currency ----------------
  await page.goto('https://dev.purplrp.com/#/main/general/setup/currency-master/list');

  await page.getByPlaceholder('Please Select Currency').click();
  await page.getByRole('option', { name: 'AED - United Arab Emirates' }).click(); 

  await page.getByRole('button', { name: 'Save' }).click();
  // await page.waitForURL('**/currency-master/list', { timeout: 60000 });
  

//   // // ---------------- Sign Out ----------------
  await page.waitForLoadState('networkidle');

  await page.locator('.TopbarChip img').click();
  await page.locator('.profile-menu-item.sign-out').click();

  await expect(page.locator('#email')).toBeVisible();
})      