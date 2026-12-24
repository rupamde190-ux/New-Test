import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';

test('Launch application', async ({ page }) => {

  test.setTimeout(120000);

    await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('anurupadasgupta2904+Demo@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('D56A835B9');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });


  // Open AP Invoice
  await page.goto('http://13.207.145.7:7070/#/main/general/master/employee/list');
await page.getByRole('combobox', { name: 'Please Select Salutation' }).click();
    await page.getByRole('option', { name: 'Mr.' }).click();
//---------employee master----------------
// Employee Photo
// await page.locator('#imageUploadField').setInputFiles('C:\\Report\\Photo.jpg'); await page.waitForTimeout(2000);
// // Employee Signature
// await page.locator('#txtLogo').setInputFiles('C:\\Report\\Signature.png'); await page.waitForTimeout(2000);
  // --------------------------------------------------
  // 2. Employee Basic Information
  // --------------------------------------------------

  // Unique Identification Number
  await page.locator('#txtTaxIdentNumber').fill('G/0045645');

  // First Name
  await page.locator('#textFirstName').fill('Anirban');

  // Last Name
  await page.locator('#textLastName').fill('Chatterjee');


  // --------------------------------------------------
  // 3. Designation
  // --------------------------------------------------

  // Open Designation dropdown
  await page.getByRole('combobox', { name: 'Please Select Designation' }).click();
    await page.locator('#drpDesignation_2').click();
 
  await page.getByRole('combobox', { name: 'Please Select Grade' }).click();
    await page.locator('#drpGrade_1').click();

  // ---Department

  await page.locator('#txtDepartment').click();
    await page.locator('#txtDepartment_0').click();
  // ----- Location
  await page.getByRole('combobox', { name: 'Please Select Location' }).click();
  await page.locator('#txtinputlocation_0').click();

  // ----Payment Term---------------------------------------------
  await page.getByRole('combobox', { name: 'Please Select Payment Term' }).click();
  await page.getByRole('option', { name: '15 Days' }).click();


    // --------------------------------------------------
    // 8. Email
    // --------------------------------------------------
    await page.locator('#txtemail').fill('anurupadasgupta2904+DY@gmail.com');
    // --------------------------------------------------
    // 9. Verify Email
    // --------------------------------------------------
    await page
      .locator('p-tabpanel:nth-of-type(1) button')
      .getByText('Verify', { exact: true })
      .click();

    // --------------------------------------------------
    // 10. Close Verify Email Dialog
    // --------------------------------------------------

    await page
      .locator('p-dialog.ng-tns-c1946505645-244')
      .getByRole('button')
      .first()
      .click();


    // ----Confirm Dialog-----------

    await page.locator('p-confirmdialog button.buttonStyleSave').click();


  // --------------------------------------------------
  // 12. Open Address Tab
  // --------------------------------------------------
  await page.getByRole('button', { name: ' Add' }).click();
  await page.waitForTimeout(3000);
  // --------------------------------------------------
  // 13. Open Address Form
  // --------------------------------------------------
  await page.getByRole('combobox', { name: 'Please select a country' }).click();
  await page.getByRole('searchbox').fill('India');
  await page.getByRole('option', { name: 'India' }).click();

  // Search State
  await page.getByRole('combobox', { name: 'Please select a state' }).click();
  await page.getByRole('searchbox').fill('West Bengal');
  await page.getByRole('option', { name: 'West Bengal' }).click();
  
  await page.getByRole('combobox', { name: 'Please select a city' }).click();
  await page.getByRole('searchbox').fill('kolk');
  await page.getByRole('option', { name: 'Kolkata' }).click();


  
  await page.locator('#address1').fill('96/ ROAD viyal');
  await page.locator('#pinzip').fill('1001');
  await page.locator('p-dialog.ng-tns-c1946505645-241 button.buttonStyleSave').click();


  // ------end--------------
  await page.waitForTimeout(3000);

});
