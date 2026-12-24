import { test, expect } from '@playwright/test';

test('Employee Grade + Document Sequence + Currency + Sign Out', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('http://13.207.145.7:7070/#//login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+NewDEMO263@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('2FE7DB748');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });
      ///------------------------Manu-----------------
      await page.locator('.menu-icon').click();
      await page.locator('a').filter({ hasText: 'Inventory' }).click();
      await page.getByRole('link', { name: 'Master' }).click();
      await page.getByRole('heading', { name: 'Item', exact: true }).click();
      ///------------------------Create New Item-----------------
        await page.getByRole('button', { name: ' Create New' }).click();
        await page.reload({ waitUntil: 'networkidle' });
        await page.getByRole('textbox', { name: 'Description' }).fill('DEMO Item 3')
        await page.getByRole('textbox', { name: 'Item Code*' }).fill('DEMO003');
        await page.locator('#itemCategory').nth(1).click();
        await page.getByRole('searchbox').fill('Demo Category-01');
        await page.locator('#itemCategory_0').click();
        await page.getByRole('combobox', { name: 'Please Select User Item Type' }).click();
        await page.getByRole('option', { name: 'Purchased Item' }).click();
        await page.getByRole('combobox', { name: 'Please Select Primary UOM' }).click();
        await page.getByRole('option', { name: 'Kg' }).click();
            
            await page.getByRole('tab', { name: ' Organization Associations' }).click();
            await page.locator('.field-checkbox > .p-element.ng-untouched > .p-checkbox > .p-checkbox-box').click();
            await page.getByRole('button', { name: 'Save' }).click();
await page.waitForTimeout(2000)
        await page.goBack({ waitUntil: 'networkidle' });
        await page.goBack({ waitUntil: 'networkidle' });
        await page.waitForTimeout(2000)
                    
        await page.getByRole('button', { name: ' Create New' }).click();
        await page.reload({ waitUntil: 'networkidle' });
        await page.getByRole('textbox', { name: 'Description' }).fill('DEMO Item 2')
        await page.getByRole('textbox', { name: 'Item Code*' }).fill('DEMO002');
        await page.locator('#itemCategory').nth(1).click();
        await page.getByRole('searchbox').fill('Demo Category-01');
        await page.locator('#itemCategory_0').click();
        await page.getByRole('combobox', { name: 'Please Select User Item Type' }).click();
        await page.getByRole('option', { name: 'Purchased Item' }).click();
        await page.getByRole('combobox', { name: 'Please Select Primary UOM' }).click();
        await page.getByRole('option', { name: 'Kg' }).click();
            
            await page.getByRole('tab', { name: ' Organization Associations' }).click();
            await page.locator('.p-dropdown-items-wrapper').click();
            await page.getByRole('button', { name: 'Save' }).click();

})