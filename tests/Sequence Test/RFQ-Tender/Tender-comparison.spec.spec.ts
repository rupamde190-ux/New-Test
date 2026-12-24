import { test, expect } from '@playwright/test';

test('Supplier Submission', async ({ page }) => {
  test.setTimeout(300_000);
  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 300_000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+sonu@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('32AE49BD1');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });
  await page.goto('https://dev.purplrp.com/#/main/tender-management/transaction/tender-comparison/list');
      await page.getByRole('button', { name: ' New Comparison' }).click();

      await page.getByRole('combobox', { name: 'Biogas HO_OU' }).click();
    await page.locator('#businessUnit_1').click();
    await page.getByRole('combobox', { name: 'Please Select RFQ No.' }).click();
    await page.getByRole('option', { name: 'RFQ/10037/26-' }).click();
    //technical tab
    await page.getByRole('tab', { name: ' Technical' }).click();
    await page.getByRole('cell', { name: 'Quality_Certificates_' }).click();
    
    await page.getByRole('cell', { name: 'Compliance_Documents' }).click();
    await page.waitForTimeout(700);
    // Ai report tab
    await page.locator('.p-element.fas').click();
    await page.waitForTimeout(38000);
    await page.getByRole('button', { name: 'Download Report' }).first().click();
    await page.getByRole('button', { name: 'Download Report' }).nth(1).click();
        // Scroll down to the bottom
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

      // Scroll up to the top
      await page.evaluate(() => window.scrollTo(0, 0));

    await page.locator('.p-element.p-ripple.ng-tns-c1946505645-97').click();
  await page.getByRole('tab', { name: ' List of Participants' }).click();
  
  
  await page.getByRole('row', { name: '1 148 Feather Touch Business' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('row', { name: '3 153 Tirumala Seven Hills' }).click();
  await page.waitForTimeout(1000);
  await page.locator('.p-element.ng-untouched.ng-pristine.ng-valid > .p-inputswitch > .p-inputswitch-slider').first().click();
    await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Save' }).click();
    await page.goto('https://dev.purplrp.com/#/main/tender-management/transaction/quotation-analysis/list');
    await page.getByRole('button', { name: 'Next Page' }).click();
    await page.getByRole('button', { name: 'Next Page' }).click();
    await page.getByRole('button', { name: 'Next Page' }).click();
    await page.getByRole('row', { name: '37 IAVL BioGas OU Demo' }).click();

await page.getByRole('button', { name: 'Edit' }).click();

await page.locator('tr:nth-child(3) > td:nth-child(3) > .p-element.ng-untouched > .p-inputswitch > .p-inputswitch-slider').click();
await page.locator('#rank2').click(); await page.getByRole('option', { name: 'L3' }).click();
await page.locator('tr:nth-child(4) > td:nth-child(3) > .p-element.ng-untouched > .p-inputswitch > .p-inputswitch-slider').click();
await page.locator('#rank4').click(); await page.getByRole('option', { name: 'L2' }).click();

await page.waitForTimeout(100000);
// await page.getByRole('button', { name: 'Save' }).click(); 




})

