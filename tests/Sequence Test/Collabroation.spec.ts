import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
  test.setTimeout(120000);

  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+TR@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('0295B6F0D');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto('https://dev.purplrp.com/#/main/isupplier/master/collaboration-team/list');
  await page.getByRole('button', { name: ' Create New' }).click();
  await page.getByRole('combobox', { name: 'Please Select Category' }).click();
  await page.getByRole('option', { name: 'Applicant Supplier' }).click();

  // await page.getByRole('option', { name: 'Proposed Supplier' }).click();
  // await page.getByRole('option', { name: 'Supplier', exact: true }).click();
  
  await page.getByRole('textbox', { name: 'Title* ' }).fill('test');
  await page.getByRole('combobox', { name: 'Please Select Country' }).click();
  await page.getByRole('searchbox').fill('Bangladesh'); 
  await page.getByRole('option', { name: 'Bangladesh', exact: true }).click();
  await page.getByText('Please Select Tax Documents').click();
  await page.getByRole('option', { name: 'Business Identification Number' }).check();
  await page.getByRole('option', { name: 'Supplementary Duty' }).check();
  await page.keyboard.press('Escape');
//----------Child part---------
  
//---1--------
await page.locator('#pn_id_215').click();
await page.getByRole('option', { name: 'General' }).click();
//getByRole('option', { name: 'General' }),getByRole('option', { name: 'Viewer' }),
//getByRole('option', { name: 'Admin', exact: true })
  await page.locator('#pn_id_216').click();
  await page.getByRole('option', { name: 'Construction Material' }).check();await page.keyboard.press('Escape');
  //getByRole('option', { name: 'Chemical Additive' })
  //---Questionnaires---
  await page.locator('#pn_id_217').click();
  await page.locator('#pn_id_217_0').check();
  await page.locator('#pn_id_217_1').check();
  await page.locator('#pn_id_217_2').check();await page.keyboard.press('Escape');
//---Eye button---
  await page.locator('#pn_id_208').click()
  await page.getByRole('button', { name: ' Add New' }).click();
  await page.getByRole('textbox', { name: 'Enter Attachment Name' }).fill('test');
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
  


  

})