import { test, expect } from '@playwright/test';

test('Supplier ANS', async ({ page }) => {
  test.setTimeout(120000);
  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {waitUntil: 'domcontentloaded',timeout: 60000,});
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('anurupadasgupta2904+Galaxy@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('52281f26');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  //-------------------------Manu---------------------------  
    await page.locator('.menu-icon').click();
    await page.getByRole('link', { name: 'Supplier Portal' }).click();
    await page.getByRole('link', { name: 'Supplier Portal' }).click();
    await page.locator('div').filter({ hasText: 'Advance Shipment Note' }).nth(5).click();
    await page.getByRole('cell', { name: '1', exact: true }).click();
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.waitForTimeout(10000);
    await page.reload();
    //supplier rate
    await page.locator('#rate0:visible').fill('100000');
    await page.locator('#rate1:visible').fill('200000');

    //tehnical file upload
    await page.getByRole('tab', { name: 'Supplier Uploaded Documents' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    const fileInput = page.locator('input[type="file"]').first();
    await expect(fileInput).toHaveCount(1, { timeout: 10000 });
    await fileInput.setInputFiles('C:/Users/ASUS/Downloads/report (20).pdf');
    await page.getByRole('textbox', { name: 'Remarks' }).fill('Supplier Test 1');
    //financial file upload
    await page.getByRole('tab', { name: 'Compliance_Documents' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    const financialFileInput = page.locator('input[type="file"]').last();
    await expect(financialFileInput).toHaveCount(1, { timeout: 10000 });
    await financialFileInput.setInputFiles('C:/Users/ASUS/Downloads/report (19).pdf');
    await page.getByRole('textbox', { name: 'Remarks' }).last().fill('Supplier Test 2');  
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('cell', { name: '1', exact: true }).click();
    await page.getByRole('button', { name: 'Submit' }).click();
    //sign out
    await page.waitForLoadState('networkidle');
    await page.locator('.TopbarChip img').click();
    await page.locator('.profile-menu-item.sign-out').click();
    



})


