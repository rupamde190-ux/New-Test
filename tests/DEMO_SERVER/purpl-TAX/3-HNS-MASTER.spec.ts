
import { test, expect, Page, Locator } from '@playwright/test';

// Opens a date field and picks a date. Only one calendar may be open at a time:
// a closing calendar stays on the page while it fades out, so wait for it to go.
async function pickDate(page: Page, field: Locator, day: string, month: string, year: string) {
  const calendar = page.getByRole('dialog', { name: 'Choose Date' });
  await expect(calendar).toHaveCount(0);
  await field.click();

  await calendar.getByRole('button', { name: 'Choose Year' }).click();
  // The year list shows one decade at a time
  if (Number(year) >= 2030) {
    await calendar.getByRole('button', { name: 'Next Decade' }).click();
  }
  await calendar.locator('.p-yearpicker-year', { hasText: year }).click();
  // First 3 letters, so 'Apr' and 'April' both match the month list
  await calendar.locator('.p-monthpicker-month', { hasText: month.slice(0, 3) }).click();
  await calendar
    .locator('td:not(.p-datepicker-other-month)')
    .getByText(day, { exact: true })
    .click();

  await expect(calendar).toHaveCount(0);
}

test('HNS/SAC MASTER', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('http://13.207.145.7:7070/#//login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+NewDEMO263@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('2FE7DB748');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');

  await page.goto('http://13.207.145.7:7070/#/main/tax/setup/hsn-sac-master/list');

  // await page.getByText('Create New', { exact: true }).click();
  // await page.getByRole('textbox', { name: 'HSN/SAC Code*' }).fill('99543152');
  // await page.getByRole('combobox', { name: 'Please Select Country' }).click();
  //   await page.getByRole('option', { name: 'India' }).click()
  // await page.getByRole('textbox', { name: 'Description *' }).fill('Computer Repair Service');
  // await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
  // await page.getByRole('option', { name: 'SAC' }).click();
  
  // await pickDate(page,page.getByRole('combobox', { name: 'Please select active date', exact: true }),
  //       '7', 'Apri', '2026',);
  //       await page.getByRole('button', { name: 'Save' }).click();
  //     await page.waitForTimeout(2000);
  //             await page.goBack({ waitUntil: 'networkidle' });
  //             await page.goBack({ waitUntil: 'networkidle' });  await page.waitForTimeout(2000);
        
//-------------------------------HSN
  await page.getByText('Create New', { exact: true }).click();
  await page.getByRole('textbox', { name: 'HSN/SAC Code*' }).fill('00008302');
  await page.getByRole('combobox', { name: 'Please Select Country' }).click();
    await page.getByRole('option', { name: 'India' }).click()
  await page.getByRole('textbox', { name: 'Description *' }).fill('Hardware Items');
  await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
  await page.getByRole('option', { name: 'HSN' }).click();
  
  await pickDate(page,page.getByRole('combobox', { name: 'Please select active date', exact: true }),
        '7', 'Apri', '2026',);
        await page.getByRole('button', { name: 'Save' }).click();
  //   // // ---------------- Sign Out ----------------
  // await page.waitForLoadState('networkidle');

  // await page.locator('.TopbarChip img').click();
  // await page.locator('.profile-menu-item.sign-out').click();


})