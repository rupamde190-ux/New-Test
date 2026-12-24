import { test, expect } from '@playwright/test';

const PAUSE = 10000; // ms between fields, adjust as needed

test('', async ({ page }) => {
  test.setTimeout(10000000);

  //------------------------Application--------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('rupamde190+Pharmacy@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('AC18C4E30');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 600000 });

  // //----STEP1----------------
  // const startYear = page.getByRole('combobox', { name: 'Start Year' });
  // await startYear.waitFor({ state: 'visible' });
  // await startYear.click();
  // await page.waitForTimeout(PAUSE);

  // const year3 = page.locator('#year_3');
  // await year3.waitFor({ state: 'visible' });
  // await year3.click();
  // await page.waitForTimeout(PAUSE);

  // const next1 = page.getByRole('button', { name: 'Next', exact: true });
  // await next1.waitFor({ state: 'visible' });
  // await next1.click();
  // await page.waitForTimeout(PAUSE);

  // //----STEP2----------------
  // await page.waitForTimeout(5000);
  // const next2 = page.getByRole('button', { name: 'Next', exact: true });
  // await next2.waitFor({ state: 'visible' });
  // await next2.click();
  // await page.waitForTimeout(PAUSE);

  //----STEP3----------------
  const nameField = page.getByRole('textbox', { name: 'Name' });
  await nameField.waitFor({ state: 'visible' });
  await nameField.fill('Anurupa Dag Gupta');

  const emailField = page.getByRole('textbox', { name: 'Email' });
  await emailField.waitFor({ state: 'visible' });
  await emailField.fill('rupamde190+TexIndia2@gmail.com');

  const bUnit = page.getByRole('combobox', { name: 'Bussiness Unit' });
  await bUnit.waitFor({ state: 'visible' });
  await bUnit.click();

  const bUnitOption = page.locator('#bUnit_0');
  await bUnitOption.waitFor({ state: 'visible' });
  await bUnitOption.click();

  const department = page.getByRole('combobox', { name: 'Department' });
  await department.waitFor({ state: 'visible' });
  await department.click();

  const deptOption = page.locator('#department_0');
  await deptOption.waitFor({ state: 'visible' });
  await deptOption.click();

  const role = page.getByRole('combobox', { name: 'Role' });
  await role.waitFor({ state: 'visible' });
  await role.click();

   await page.getByRole('option', { name: 'Admin', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Admin', exact: true })).toBeVisible();

  const grade = page.getByRole('combobox', { name: 'Select Grade' });
  await grade.waitFor({ state: 'visible' });
  await grade.click();

  const gradeA = page.getByRole('option', { name: 'Grade A' });
  await gradeA.waitFor({ state: 'visible' });
  await gradeA.click();


  const designation = page.locator('div').filter({ hasText: /^Select Designation$/ }).first();
  await designation.waitFor({ state: 'visible' });
  await designation.click();


  const Manager = page.getByRole('option', { name: 'Manager' });
  await Manager.waitFor({ state: 'visible' });
  await Manager.click();
await page.waitForTimeout(PAUSE);

  const sendInvite = page.getByRole('button', { name: 'Send Invite' });
  await sendInvite.waitFor({ state: 'visible' });
  await sendInvite.click();
  await page.waitForTimeout(PAUSE);

  const saveProceed = page.getByRole('button', { name: 'Save & Proceed' });
  await saveProceed.waitFor({ state: 'visible' });
  await saveProceed.click();
  





});