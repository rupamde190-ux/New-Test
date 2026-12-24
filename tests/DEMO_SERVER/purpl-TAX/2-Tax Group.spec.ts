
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

test('TAX Group', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('http://13.207.145.7:7070/#//login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+RC4@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('737A0C43B');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
//tax rate rule
await page.goto('http://13.207.145.7:7070/#//main/tax/setup/tax-group/list');
      //-----------------------------------Inter GST
      await page.getByRole('button', { name: ' Create New' }).click();
        await page.getByRole('combobox', { name: 'Please Select Supply Type' }).click();
        await page.getByRole('option', { name: 'InterState' }).click();

        await page.getByRole('textbox', { name: 'Tax Group Name' }).fill('Inter GST 18%');

      // date: pickDate(page, field, day, month, year)
      await pickDate(page,page.getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'April', '2026',);
        await page.locator('.col-sm-4 > .p-element.ng-untouched > .p-inputswitch > .p-inputswitch-slider').first().click();
        //clild part
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Rate Rule' }).click();
        await page.getByRole('option', { name: 'IGST 18%' }).click();
        await page.getByRole('textbox').nth(3).fill('0');
              await page.getByRole('button', { name: 'Save' }).click();
              await page.waitForTimeout(2000);
              await page.goBack({ waitUntil: 'networkidle' });
              await page.goBack({ waitUntil: 'networkidle' });  await page.waitForTimeout(2000);
        
        //-------------------------------------Intra GST
      await page.getByRole('button', { name: ' Create New' }).click();
        await page.getByRole('combobox', { name: 'Please Select Supply Type' }).click();
        await page.getByRole('option', { name: 'IntraState' }).click();

        await page.getByRole('textbox', { name: 'Tax Group Name' }).fill('Intra GST 18%');

      // date: pickDate(page, field, day, month, year)
      await pickDate(page,page.getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'April', '2026',);
        await page.locator('.col-sm-4 > .p-element.ng-untouched > .p-inputswitch > .p-inputswitch-slider').first().click();
        //clild part
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Rate Rule' }).click();
        await page.getByRole('option', { name: 'SGST 9%' }).click();
        await page.getByRole('textbox').nth(3).fill('0');
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Rate Rule' }).click();
        await page.getByRole('option', { name: 'CGST 9%' }).click();
        await page.locator('tr:nth-child(2) > td:nth-child(3) > .precedence-container > .horizontal-inputs > input').first().fill('0');
      await page.getByRole('button', { name: 'Save' }).click();





  })
