import { test, expect } from '@playwright/test';
import { selectLovFirstMatch } from '../../../../utils/helpers';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);
// //------------------------Application--------------------------------------  
 await page.goto('https://dev.purplrp.com/#/login');
   
  await page.locator('#email:visible').fill('anurupadasgupta2904+nessa1@gmail.com');
  await page.locator('#password:visible').fill('AAD192B83');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });
///------------------------Manu-----------------
await page.locator('.menu-icon').click();
await page.getByRole('link', { name: 'Supplier Portal' }).click();
await page.getByRole('heading', { name: 'Supplier' }).nth(3).click();
///------------------------Create New Supplier-----------------
await page.getByRole('button', { name: ' Create New' }).click();
await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('combobox', { name: 'Please Select Registration' }).click();
  await page.getByRole('option', { name: 'Registered', exact: true }).click();
  await page.getByRole('textbox', { name: 'GSTIN' }).click();
  await page.getByRole('textbox', { name: 'GSTIN' }).fill('19BKPPS8185J1Z0');
  await page.getByRole('row', { name: '1 dropdown trigger' }).click();
  await page.getByRole('combobox', { name: 'Please Select Project' }).click();
  await page.locator('#projectId0_0').click();
  await page.locator('div').filter({ hasText: /^Please Select Payment Method$/ }).click();
  await page.getByRole('option', { name: 'NEFT' }).click();


  await page.getByRole('tab', { name: ' Contact Details' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('combobox', { name: 'Please Select Contact Title' }).click();
  await page.getByRole('option', { name: 'Mr.' }).click();
  // await page.getByRole('option', { name: 'Mrs.' }).check();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Alak');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Saha');
  await page.getByRole('textbox', { name: 'Contact Number' }).fill('698565625');
  await page.getByRole('textbox', { name: 'Email' }).fill('rupamde190+25@gmail.com');


  await page.getByRole('tab', { name: ' Manage Operating Units' }).click();
  await page.locator('#operatingUnitId0').click();

  await page.getByRole('tab', { name: ' Bank Details' }).click();
      await page.getByRole('button', { name: ' Add' }).click();
      
      await page.getByRole('spinbutton', { name: 'Account Number' }).click();
      await page.getByRole('spinbutton', { name: 'Account Number' }).fill('0021358556789');
  await page.getByRole('textbox', { name: 'IFSC' }).fill('SBIN0015280');
  await page.getByRole('cell').nth(1).dblclick();
  await page.getByRole('textbox', { name: 'Account Holder Name' }).fill('Rupam Dey');
  // Account Type: search "Sav", then pick the first result (#accountType0_0 = Savings)
  await selectLovFirstMatch(page, page.getByRole('combobox', { name: 'Please Select Account Type' }), 'Sav','#accountType0_0',);

  // await page.getByRole('tab', { name: ' Localization' }).click();
  // await page.getByRole('combobox', { name: 'Please Select Direct Tax' }).click();
  // await page.getByRole('option', { name: 'Company' }).click();
  // await page.getByRole('combobox', { name: 'Please Select TDS Section' }).click();
  // await page.getByRole('option', { name: 'SEC. 194C (Others)' }).click();
  // await page.getByRole('textbox', { name: 'Certificate No' }).first().fill('TDS-2023-24');

  await page.getByRole('tab', { name: ' Accounting' }).click();
  await page.waitForTimeout(2000)
  await page.getByRole('tab', { name: ' Item Variant' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('combobox', { name: 'Please Select Item Category' }).click();
  await page.getByRole('option', { name: 'Raw Materials' }).click();
  
      await page.locator('.pi.pi-eye').first().click();
      await page.locator('#addproductspecification').getByRole('button', { name: ' Add' }).click();
      await page.getByRole('textbox', { name: 'Specification Name' }).click();
      await page.getByRole('textbox', { name: 'Specification Name' }).fill('TMT');
      await page.locator('#saveProductSpecification').click();
      await page.locator('#saveButton').click();
        await page.getByRole('button', { name: 'Self Approval' }).click();
        await page.waitForTimeout(2000)
        await page.goBack({ waitUntil: 'networkidle' });
        await page.goBack({ waitUntil: 'networkidle' });
        await page.waitForTimeout(2000)
        
        //Supplier access 
        await page.getByRole('cell', { name: '1', exact: true }).click();
        await page.getByRole('button', { name: 'Edit' }).click();
        await page.getByRole('tab', { name: ' Access' }).click();
        await page.locator('.giveAccessInputSwitchStyle > .p-element.ng-untouched > .p-inputswitch > .p-inputswitch-slider').click();
        await page.getByRole('textbox', { name: 'Supplier Access Mail ID' }).fill('rupamde190+236@gmail.com');
        await page.getByText('Please Select Role').click();
        await page.locator('#access_0').check();
        await page.locator('#saveButton').click();
      await page.getByRole('button', { name: 'Preview' }).click();
      
      await page.getByRole('dialog').getByRole('button').filter({ hasText: /^$/ }).click();



      

})