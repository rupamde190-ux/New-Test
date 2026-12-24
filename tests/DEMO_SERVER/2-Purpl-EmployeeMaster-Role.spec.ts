import { test, expect } from '@playwright/test';


test('Launch application', async ({ page }) => {

  test.setTimeout(1200000);

    await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+NewDEMO263@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('2FE7DB748');
  await page.getByRole('button', { name: 'Sign In' }).click();
   await page.waitForURL('**/main/**', { timeout: 60000 });

//   await page.goto('http://13.207.145.7:7070/#/main/general/master/employee/list');
//   await page.getByRole('button', { name: ' Create New' }).click();
//     await page.waitForLoadState('networkidle');
//   await page.getByRole('combobox', { name: 'Please Select Company' }).click();
//   await page.getByRole('option', { name: 'Demo Company Pvt. ltd.' }).click();
// await page.getByRole('combobox', { name: 'Please Select Salutation' }).click();
//     await page.getByRole('option', { name: 'Mr.' }).click();
// //---------employee master----------------
// // //Employee Photo
// // await page.locator('#imageUploadField').setInputFiles('C://Report//Photo.jpg'); await page.waitForTimeout(2000);
// // // Employee Signature
// // await page.locator('#txtLogo').setInputFiles('C://Report//Signature.png'); await page.waitForTimeout(2000);
//   // --------------------------------------------------
//   // 2. Employee Basic Information
//   // --------------------------------------------------

//   // Unique Identification Number
//   await page.locator('#txtTaxIdentNumber').fill('G/25312');

//   // First Name
//   await page.locator('#textFirstName').fill('Dilip');

//   // Last Name
//   await page.locator('#textLastName').fill('Chatterjee');


//   // --------------------------------------------------
//   // 3. Designation
//   // --------------------------------------------------

//   // Open Designation dropdown
//   await page.getByRole('combobox', { name: 'Please Select Designation' }).click();
//     await page.locator('#drpDesignation_2').click();
 
//   await page.getByRole('combobox', { name: 'Please Select Grade' }).click();
//     await page.locator('#drpGrade_1').click();

//   // ---Department

//   await page.getByRole('combobox', { name: 'Please Select Department' }).click();
//     await page.locator('#txtDepartment_0').click();
//   // ----- Location
//   await page.getByRole('combobox', { name: 'Please Select Location' }).click();
//   await page.locator('#txtinputlocation_0').click();

//   // ----Payment Term---------------------------------------------
//   await page.getByRole('combobox', { name: 'Please Select Payment Term' }).click();
//   await page.getByRole('option', { name: '30 Days' }).click();


//     // --------------------------------------------------
//     // 8. Email
//     // --------------------------------------------------
//       await page.locator('#txtemail').fill('rupamde190+NewDEMO263@gmail.com');
//     // --------------------------------------------------
//     // // 9. Verify Email
//     // // --------------------------------------------------
//     await page
//       .locator('p-tabpanel:nth-of-type(1) button')
//       .getByText('Verify', { exact: true })
//       .click();

//     // --------------------------------------------------
//     // 10. Close Verify Email Dialog
//     // --------------------------------------------------

//     // Find the dialog by its title; ng-tns-* classes change on every run
//     const verifyDialog = page.getByRole('dialog', { name: 'Verify Your Email' });
//     await expect(verifyDialog.getByText('Email verified successfully')).toBeVisible({ timeout: 30000 });
//     await verifyDialog.getByRole('button').first().click(); // the X close button
//     await expect(verifyDialog).toBeHidden();



//   // --------------------------------------------------
//   // 12. Open Address Tab
//   // --------------------------------------------------
//   await page.getByRole('tab', { name: ' Address' }).click();
//   await page.getByRole('button', { name: ' Add' }).click();
//   await page.waitForTimeout(3000);
//   // --------------------------------------------------
//   // 13. Open Address Form
//   // --------------------------------------------------
//   // Opens a searchable dropdown, types in ITS OWN filter box, and picks an option.
//   // Earlier dropdowns leave their filter boxes in the page, so a plain
//   // getByRole('searchbox') matches more than one.
//   const searchAndSelect = async (placeholder: string, search: string, option: string) => {
//     const combo = page.getByRole('combobox', { name: placeholder });
//     await combo.click();
//     const listId = await combo.getAttribute('aria-controls');
//     const searchbox = listId
//       ? page.locator(`input[role="searchbox"][aria-owns="${listId}"]`)
//       : page.getByRole('searchbox').last(); // newest panel if the id is missing
//     await searchbox.fill(search);
//     await page.getByRole('option', { name: option, exact: true }).click();
//   };

//   await searchAndSelect('Please select a country', 'India', 'India');
//   await searchAndSelect('Please select a state', 'West Bengal', 'West Bengal');
//   await searchAndSelect('Please select a city', 'kolk', 'Kolkata');


  
//   await page.locator('#address1').fill('96/ ROAD viyal');
//   await page.locator('#pinzip').fill('1001');
//   // Save button of the dialog that contains the address form
//   const addressDialog = page.getByRole('dialog').filter({ has: page.locator('#address1') });
//   await addressDialog.locator('button.buttonStyleSave').click();
//   await expect(addressDialog).toBeHidden(); // let the dialog finish closing

  
  
// await page.waitForTimeout(30000);
// await page.locator('#saveButton').click();
// await page.waitForTimeout(3000);
// await page.goto('http://13.207.145.7:7070/#//main/general/master/employee/list');

//   await page.goto('http://13.207.145.7:7070/#//main/general/setup/role/list');
//   // await page.getByRole('cell', { name: '5', exact: true }).click();
//   await page.getByRole('cell', { name: 'General' }).click();
//   await page.getByRole('button', { name: 'User Creation' }).click();
//   await page.getByRole('button', { name: ' Add' }).click();
//   await page.getByRole('combobox', { name: 'Please Select Employee Name' }).click();
//   await page.getByRole('option', { name: 'Dilip Chatterjee' }).click();
//   await page.getByRole('button', { name: 'Save' }).click();
    

//   // ------end--------------
//   await page.waitForTimeout(3000);
//   await page.goto('http://13.207.145.7:7070/#//main/general/setup/designation/list');

// await page.getByRole('button', { name: /\+?\s*Add/i }).click();  

// await page.getByPlaceholder('Designation Name', { exact: true }).last().fill('Sales Associate');

// // ==============================
// // EFFECTIVE FROM
// // ==============================

// const effectiveFrom = page
//   .getByPlaceholder('Effective From Date', { exact: true })
//   .last();

// await expect(effectiveFrom).toBeVisible({ timeout: 10000 });

// await effectiveFrom.click();

// // ==============================
// // CALENDAR
// // ==============================

// const calendar = page.locator('.p-datepicker').last();

// await expect(calendar).toBeVisible({ timeout: 10000 });

// const previousMonth = calendar.locator('.p-datepicker-prev');

// await expect(previousMonth).toBeVisible({ timeout: 10000 });

// // date
//     await page.locator('#activeDate4').getByRole('combobox', { name: 'Effective From Date' }).click();
//     await page.getByRole('button', { name: 'Choose Month' }).click();
//     await page.getByText('Apr').click();
//     await page.getByText('1').nth(2).click();


// // ==============================
// // SAVE
// // ==============================

// await page.getByRole('button', {name: 'Save',exact: true}).click();

  // ---------------- Currency ----------------
  await page.goto('http://13.207.145.7:7070/#//main/general/setup/currency-master/list');

  await page.getByPlaceholder('Please Select Currency').click();
  await page.getByRole('option', { name: 'AED - United Arab Emirates' }).click(); 

  await page.getByRole('button', { name: 'Save' }).click();
  // await page.waitForURL('**/currency-master/list', { timeout: 60000 });
  

//   // // ---------------- Sign Out ----------------
  await page.waitForLoadState('networkidle');

  await page.locator('.TopbarChip img').click();
  await page.locator('.profile-menu-item.sign-out').click();







});
