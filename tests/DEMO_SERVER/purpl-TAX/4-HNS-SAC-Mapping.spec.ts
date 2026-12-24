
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

test('HNS/SAC Mapping', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+RC4@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('737A0C43B');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', {timeout: 60000,});
    await page.waitForLoadState('networkidle');

  await page.goto('http://13.207.145.7:7070/#/main/tax/setup/hsn-sac-code/list');
  
//------------------------SAC MAPPING
  await page.getByText('Create New', { exact: true }).click();
      await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
        await page.getByRole('option', { name: 'SAC' }).click()
      await page.getByRole('combobox', { name: 'Please Select Tax Control' }).click();
        await page.getByRole('option', { name: 'India Localization' }).click();
      await page.getByRole('combobox', { name: 'Please Select Code' }).click();
      await page.getByRole('option', { name: '998713' }).click();//define in betten {"SAC code you make "}
    ///Active date
      await pickDate(page,page.locator('#activeDate').getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
    // Clild part
        await page.getByRole('button', { name: ' Add' }).click();
        await page.locator('#taxGroup0').click();
        await page.getByRole('option', { name: 'Inter GST 18%' }).click();
        await pickDate(page,page.getByRole('tabpanel', { name: ' Assigned Tax Group' }).
          getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Group' }).click();
        await page.getByRole('option', { name: 'Intra GST 18%' }).click();
        await pickDate(page,page.getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
        await page.getByRole('button', { name: 'Save' }).click();
      await page.waitForTimeout(2000);
              await page.goBack({ waitUntil: 'networkidle' });
              await page.goBack({ waitUntil: 'networkidle' });  await page.waitForTimeout(2000);
        

///-------------------------------HSN MAPPING
await page.getByRole('combobox', { name: 'Please Select Classification' }).click();
        await page.getByRole('option', { name: 'HSN' }).click()
      await page.getByRole('combobox', { name: 'Please Select Tax Control' }).click();
        await page.getByRole('option', { name: 'India Localization' }).click();
      await page.getByRole('combobox', { name: 'Please Select Code' }).click();
      await page.getByRole('option', { name: ' 8302' }).click();//define in betten {"HNS code you make "}
    ///Active date
      await pickDate(page,page.locator('#activeDate').getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
    // Clild part
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Group' }).click();
        await page.getByRole('option', { name: 'Inter GST 18%' }).click();
        await pickDate(page,page.getByRole('tabpanel', { name: ' Assigned Tax Group' }).
          getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
        await page.getByRole('button', { name: ' Add' }).click();
        await page.getByRole('combobox', { name: 'Please Select Tax Group' }).click();
        await page.getByRole('option', { name: 'Intra GST 18%' }).click();
        await pickDate(page,page.getByRole('combobox', { name: 'Active Date', exact: true }),
        '7', 'Apri', '2026',);
await page.getByRole('button', { name: 'Save' }).click();
      await page.waitForTimeout(2000);
              await page.goBack({ waitUntil: 'networkidle' });
              await page.goBack({ waitUntil: 'networkidle' });  await page.waitForTimeout(2000);
        

})