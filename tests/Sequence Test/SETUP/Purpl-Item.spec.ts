import { test, expect } from '@playwright/test';

test('Employee Grade + Document Sequence + Currency + Sign Out', async ({ page }) => {
  test.setTimeout(120000);

  // Login
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('anurupadasgupta2904+nessa1@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('AAD192B83');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });
      ///------------------------Manu-----------------
      await page.locator('.menu-icon').click();
      await page.getByRole('link', { name: 'Supplier Portal' }).click();
      await page.getByRole('heading', { name: 'Item', exact: true }).click();
      ///------------------------Create New Item-----------------
        await page.getByRole('button', { name: ' Create New' }).click();
        await page.reload({ waitUntil: 'networkidle' });
        await page.getByRole('textbox', { name: 'Description' }).fill('Test Item')
        await page.getByRole('textbox', { name: 'Item Code*' }).fill('23621003');
        await page.locator('#itemCategory').nth(1).click();
        await page.getByRole('searchbox').fill('Raw Materials');
        await page.locator('#itemCategory_0').click();
        await page.getByRole('combobox', { name: 'Please Select User Item Type' }).click();
        await page.getByRole('option', { name: 'Purchased Item' }).click();
        await page.getByRole('combobox', { name: 'Please Select Primary UOM' }).click();
        await page.locator('div').filter({ hasText: /^kg$/ }).nth(3).click();
            
            
            await page.getByRole('tab', { name: ' Organization Associations' }).click();
            await page.locator('.p-dropdown-items-wrapper').click();await page.locator('.p-dropdown-items-wrapper').click();
            await page.getByRole('button', { name: 'Save' }).click();

})