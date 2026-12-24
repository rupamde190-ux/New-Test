
import { test, expect } from '@playwright/test';

test('Launch application', async ({ page }) => {
test.setTimeout(120000);
// //------------------------Application--------------------------------------  
  await page.goto('http://13.207.145.7:7070/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+Demo-new@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('50FF6DE77');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  await page.goto('http://13.207.145.7:7070/#/main/general/setup/role/list');

    await page.getByRole('button', { name: ' Create New' }).click();
     await page.getByRole('textbox', { name: 'Role Name' }).fill('SUPPLIER_1');
     await page.getByText('Please Select Business Unit').click();
    await page.getByRole('option', { name: 'Default Business Unit' }).click();
    await page.locator('div').filter({ hasText: /^Please Select Department$/ }).nth(1).click();
    await page.getByRole('option', { name: 'All' }).click();
    await page.locator('.p-inputswitch-slider').first().click();
    await page.locator('#accessRolePermission4').getByText('Procure').click();
    await page.locator('#selfSwitch > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#accessRolePermission4').getByText('Procure').click();
    await page.getByRole('strong').filter({ hasText: 'Transaction' }).click();
    await page.locator('#createSwitch2 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#viewSwitch5 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#accessRolePermission5').getByText('Finance').click();
    await page.locator('#createSwitch0 > .p-inputswitch > .p-inputswitch-slider').click();
    await page.locator('#viewSwitch3 > .p-inputswitch > .p-inputswitch-slider').click();
    // await page.getByRole('button', { name: 'Save' }).click();
    


    
})