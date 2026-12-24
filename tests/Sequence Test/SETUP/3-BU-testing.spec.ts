import { test, expect } from '@playwright/test';
import { time } from 'node:console';

test('Launch application', async ({ page }) => {

  test.setTimeout(12000000);

    await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+RDpharmacy@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('CE32D6599');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

// // company info
//     await page.goto('https://dev.purplrp.com/#/main/general/setup/subsidiary/list');
//       await page.getByRole('cell', { name: '1', exact: true }).click();
//       await page.getByRole('button', { name: 'Edit' }).click();
//         await page.getByRole('textbox', { name: 'Short Name*' }).fill('Test Com')
//         await page.getByRole('textbox', { name: 'PAN *' }).fill('523654125632')
//       await page.getByRole('textbox', { name: 'TAN*' }).fill('2563311455321545');
//       await page.getByRole('textbox', { name: 'CIN *' }).fill('523656471122523');
//       await page.locator('#needAccounting > .p-inputswitch > .p-inputswitch-slider').click();
//       await page.getByRole('combobox', { name: 'Please Select Accounting' }).click();
//         await page.getByRole('option', { name: 'Purpl Accounting' }).click();
//         await page.getByRole('combobox', { name: 'Please Select Location' }).click();
//         await page.getByRole('option', { name: 'Registered', exact: true }).click();
//         await page.getByRole('textbox', { name: 'Location Registration Number' }).fill('25633145233')
//         await page.getByRole('tab', { name: ' Entity Sequence' }).check();
//         await page.getByRole('button', { name: 'Save' }).click();
// //GP 
//     await page.goto('https://dev.purplrp.com/#/main/general/setup/general-preferences/action/U2FsdGVkX1_ExKKT1_3tjorLkgnUkv-rIVgjXexL9mE/U2FsdGVkX18swRN9_VliuAn8eNi3psdcfrIWwZ9j7SQ');
//       await page.getByRole('button', { name: 'Edit' }).click();
//       await page.waitForTimeout(5000);
//       await page.getByRole('combobox', { name: 'Please Select Default Supplier Prepayment Account' }).click();
//         await page.getByRole('option', { name: 'Accumulated Depreciation-' }).click();
//       await page.getByRole('combobox', { name: 'Please Select Default Supplier Payable Account' }).click();
//         await page.getByRole('option', { name: 'Asset Received But Not Billed' }).click();
//         await page.getByRole('tab', { name: ' Approval Routing' }).click();
//           await page.getByRole('tab', { name: ' Approval Routing' }).click();
//           await page.getByRole('row', { name: 'Master Supplier' }).click();
//           await page.getByRole('row', { name: 'Master Proposed Supplier' }).click();
//           await page.getByRole('row', { name: 'Master Customer' }).click();
//           await page.getByRole('row', { name: 'Master Item' }).click();
//           await page.getByRole('row', { name: 'Transaction Purchase Requisition' }).click();
//           await page.getByRole('row', { name: 'Transaction Purchase Order' }).click();
//           await page.getByRole('row', { name: 'Transaction AP Invoice' }).click();
//           await page.getByRole('row', { name: 'Transaction Payment Request' }).click();
//           await page.getByRole('row', { name: 'Transaction Make Payment' }).click();
//           await page.getByRole('row', { name: 'Transaction Return To Supplier' }).click();
//           await page.getByRole('row', { name: 'Transaction Debit Note' }).click();
//           await page.getByRole('row', { name: 'Transaction Advance Payment' }).click();
//           await page.getByRole('row', { name: 'Transaction Bill of Entry' }).click();
//           await page.getByRole('row', { name: 'Transaction Sales Order' }).click();
//           await page.getByRole('row', { name: 'Transaction AR Invoice' }).click();
//           await page.getByRole('row', { name: 'Transaction Customer Return Request' }).click();
//           await page.getByRole('row', { name: 'Transaction Credit Memo' }).click();
//           await page.getByRole('row', { name: 'Transaction Customer Refund' }).click();
//           await page.getByRole('row', { name: 'Transaction Customer Receipt' }).click();
//           await page.getByRole('row', { name: 'Transaction Customer Return', exact: true }).click();
//           await page.getByRole('row', { name: 'Transaction Customer Deposit' }).click();
//           await page.getByRole('row', { name: 'Transaction Claim' }).click();
//           await page.getByRole('row', { name: 'Transaction Business Trip' }).click();
//           await page.getByRole('row', { name: 'Transaction Request For' }).click();


//       await page.getByRole('tab', { name: ' Tax Preference' }).click();
//       await page.locator('#taxApplicable > .p-inputswitch > .p-inputswitch-slider').click();
//         await page.getByRole('combobox', { name: 'Please Select Tax Activation' }).click();
//         await page.getByRole('button', { name: 'Choose Month' }).click();
//         await page.getByText('Apr').click();
//         await page.getByText('1').nth(1).click();

//         await page.locator('#HSNSACApplicable > .p-inputswitch > .p-inputswitch-slider').click();
//         await page.locator('#thresholdApplicable > .p-inputswitch > .p-inputswitch-slider').click();
//            await page.getByRole('button', { name: 'Save' }).click();
        
//BU
  await page.goto('https://dev.purplrp.com/#/main/general/setup/business-unit/list');


  await page.getByText('Create New', { exact: true }).click();
  // ---------------------------------------------------
  // 1. Location Name
  // ---------------------------------------------------
// await page.getByRole('combobox', { name: 'Please Select Company' }).click();
// await page.getByRole('option', { name: 'Torrent Power Ltd.' }).click();
  await page.getByPlaceholder('Location Name', { exact: true }).fill('Kolkata Location');


  // ---------------------------------------------------
  // 2. Parent Location TOGGLE
  // ---------------------------------------------------

  const parentToggle = page.locator('p-inputswitch').first();

  // Check current state before clicking
  const toggleInput = parentToggle.locator('input');

  if (!(await toggleInput.isChecked())) {
    await parentToggle.click();
  }



  // ---------------------------------------------------
  // 4. Location Type
  // ---------------------------------------------------

  const locationType = page.getByPlaceholder(
    'Please Select Location Type',
    { exact: true }
  );

  await locationType.click();

  // CHANGE THIS VALUE according to your application
  await page.getByRole('option', {name: 'Stockable',exact: true}).click();


  // --------------------------------------------------
  // 13. Open Address Form
  // --------------------------------------------------
  // Opens a searchable dropdown, types in ITS OWN filter box, and picks an option.
  // Earlier dropdowns leave their filter boxes in the page, so a plain
  // getByRole('searchbox') matches more than one.
    const loc = page.locator('#locationAddress');
  console.log('count:', await loc.count());          // 2+ → strict-mode violation
  console.log('visible:', await loc.isVisible());    // false → not rendered yet / in a closed dialog
  await loc.scrollIntoViewIfNeeded();
    const searchAndSelect = async (placeholder: string, search: string, option: string) => {
    const combo = page.getByRole('combobox', { name: placeholder });
    await combo.click();
    const listId = await combo.getAttribute('aria-controls');
    const searchbox = listId
      ? page.locator(`input[role="searchbox"][aria-owns="${listId}"]`)
      : page.getByRole('searchbox').last(); // newest panel if the id is missing
    await searchbox.fill(search);
    await page.getByRole('option', { name: option, exact: true }).click();
  };

  await searchAndSelect('Please select a country', 'India', 'India');
  await searchAndSelect('Please select a state', 'West Bengal', 'West Bengal');
  await searchAndSelect('Please select a city', 'kolk', 'Kolkata');


  
  await page.locator('#address1').fill('96/ ROAD viyal');
  await page.locator('#pinzip').fill('1001');
  // Save button of the dialog that contains the address form
  const addressDialog = page.getByRole('dialog').filter({ has: page.locator('#address1') });
  await addressDialog.locator('button.buttonStyleSave').click();
  await expect(addressDialog).toBeHidden(); // let the dialog finish closing



  // ---------------------------------------------------
  // 7. EFFECTIVE FROM
  // ---------------------------------------------------
    await page.getByRole('combobox', { name: 'Please Select Effective From' }).click();
    await page.getByRole('button', { name: 'Choose Month' }).click();
    await page.getByText('Apr').click();
    await page.getByText('1').nth(2).click();


  // ---------------------------------------------------
  // 8. REGISTRATION TYPE
  // ---------------------------------------------------

  const registrationType = page.getByPlaceholder('Please Select Registration Type',{ exact: true }); 
  await expect(registrationType).toBeVisible();await registrationType.click();


  // CHANGE THIS VALUE according to your application
  await page.getByRole('option', { name: 'Unregistered' }).click();


  const mainSaveButton = page.getByRole('button', {name: 'Save',exact: true }).last();

  await expect(mainSaveButton).toBeVisible();

  await mainSaveButton.click();


  // ---------------------------------------------------
  // 10. WAIT FOR SAVE TO COMPLETE
  // ---------------------------------------------------

  // await page.waitForLoadState('networkidle');
await page.getByRole('combobox', { name: 'Please Select Company' }).click();
await page.getByRole('option', { name: 'Torrent Power Ltd.' }).click();

  await page.getByText('Create New', { exact: true }).click();

  await page
    .locator('input[placeholder="Business Unit Name"]')
    .fill('BU6');

  await page
    .locator('input[placeholder="Description"]')
    .fill("test");


  // ==============================
  // EFFECTIVE FROM
  // ==============================
    await page.getByRole('combobox', { name: 'Please Select Effective From' }).click();
    await page.getByRole('button', { name: 'Choose Month' }).click();
    await page.getByText('Apr').click();
    await page.getByText('1').nth(2).click();

  // ==============================
  // SAVE
  // ==============================

  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(3000);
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
  await page.goto(
    'https://dev.purplrp.com/#/main/general/setup/project/list'
  );


  await page.getByText('Create New', { exact: true }).click();

//   await page.getByRole('combobox', { name: 'Please Select Company' }).click();
// await page.getByRole('option', { name: 'TexMaCo. Pvt. Ltd' }).click();

  await page.locator('input[placeholder="Project Name"]').fill('CRC Micro'); 
    await page .locator('input[placeholder="Project ID"]') .fill("test ID 1");

  await page.getByPlaceholder('Please Select Project Status').click();

await page
  .getByRole('option', { name: 'Awarded', exact: true })
  .click();

// ==============================
// Start Date
// ==============================

const startDate = page.locator('#startDate input');

await expect(startDate).toBeVisible({ timeout: 10000 });

await startDate.click();

// Jump straight to April with the month picker (works whatever month it opens on)
const startCalendar = page.getByRole('dialog', { name: 'Choose Date' });
await startCalendar.getByRole('button', { name: 'Choose Month' }).click();
await startCalendar.locator('.p-monthpicker-month', { hasText: 'Apr' }).click();
await startCalendar
  .locator('td:not(.p-datepicker-other-month)')
  .getByText('1', { exact: true })
  .click();

// The field shows dates as DD-Mon-YYYY
await expect(startDate).toHaveValue('01-Apr-2026');
await page.getByRole('button', { name: 'Save' }).click();






})