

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

test('TAX RATE', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+NewDEMO263@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('2FE7DB748');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');
//tax rate rule
await page.goto('http://13.207.145.7:7070/#/main/tax/setup/tax-rate/list');
      //-----------------------------------SSGT

      await page.getByRole('button', { name: ' Create New' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Regime' }).click();
        await page.getByRole('option', { name: 'GST' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Type' }).click();
        await page.getByRole('option', { name: 'SGST' }).click();
            //getByRole('option', { name: 'CGST' }), //getByRole('option', { name: 'SGST' })
      await page.getByRole('textbox', { name: 'Tax Name' }).fill('SGST 9%');
      await page.getByRole('spinbutton', { name: 'Tax Rate' }).fill('9');
            await page.getByRole('combobox', { name: 'Please Select Input Tax' }).click();
        await page.getByRole('option', { name: 'Input Tax SGST-Input Tax SGST' }).click();
          //getByRole('option', { name: 'Input Tax IGST-Input Tax IGST' }), //getByRole('option', { name: 'Input Tax IGST-Input Tax IGST' })

      // date: pickDate(page, field, day, month, year)
      await pickDate(page,page.getByRole('combobox', { name: 'Effective From', exact: true }),
        '7', 'April', '2026',);
        await page.locator('.p-inputswitch-slider').first().click();
    await page.getByRole('button', { name: 'Save' }).click();
                await page.waitForTimeout(2000);
      await page.goBack({ waitUntil: 'networkidle' });
        await page.goBack({ waitUntil: 'networkidle' });  await page.waitForTimeout(2000);
      //---------------------------------------CSGT

      await page.getByRole('button', { name: ' Create New' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Regime' }).click();
        await page.getByRole('option', { name: 'GST' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Type' }).click();
        await page.getByRole('option', { name: 'CGST' }).click();
             //getByRole('option', { name: 'SGST' })
      await page.getByRole('textbox', { name: 'Tax Name' }).fill('CGST 9%');
      await page.getByRole('spinbutton', { name: 'Tax Rate' }).fill('9');
            await page.getByRole('combobox', { name: 'Please Select Input Tax' }).click();
        await page.getByRole('option', { name: 'Input Tax CGST-Input Tax CGST' }).click();
          //getByRole('option', { name: 'Input Tax IGST-Input Tax IGST' })

      // date: pickDate(page, field, day, month, year)
      await pickDate(page,page.getByRole('combobox', { name: 'Effective From', exact: true }),
        '7', 'April', '2026',);
        await page.locator('.p-inputswitch-slider').first().click();
    await page.getByRole('button', { name: 'Save' }).click();
              await page.waitForTimeout(2000)
        await page.goBack({ waitUntil: 'networkidle' });
        await page.goBack({ waitUntil: 'networkidle' });
        await page.waitForTimeout(2000)

    //-------------------------------ISGT

      await page.getByRole('button', { name: ' Create New' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Regime' }).click();
        await page.getByRole('option', { name: 'GST' }).click();
      await page.getByRole('combobox', { name: 'Please Select Tax Type' }).click();
        await page.getByRole('option', { name: 'IGST' }).click();
          await page.getByRole('textbox', { name: 'Tax Name' }).fill('IGST 18%');
      await page.getByRole('spinbutton', { name: 'Tax Rate' }).fill('18');
            await page.getByRole('combobox', { name: 'Please Select Input Tax' }).click();
        await page.getByRole('option', { name: 'Input Tax IGST-Input Tax IGST' }).click();

      // date: pickDate(page, field, day, month, year)
      await pickDate(page,page.getByRole('combobox', { name: 'Effective From', exact: true }),
        '7', 'April', '2026',);
        await page.locator('.p-inputswitch-slider').first().click();
    await page.getByRole('button', { name: 'Save' }).click();




  })
