import { test, expect, Page, Locator } from '@playwright/test';

/* ============================================================
 *  CONFIG – change these values only
 * ============================================================ */
const CONFIG = {
  decrement: 1,            // amount to minus each round (₹) – must be >= "Min ₹1.00"
  rounds: 3,               // how many times to reduce the price
  saveEachRound: true,     // click Save after every round
  waitBetweenRounds: 3000, // ms to wait after Save before next round
  // Optional: different decrement per line (index 0 = line 1). Leave [] to use `decrement` for all.
  perLineDecrement: [] as number[], // e.g. [1, 2, 5, 1]
};

/* ============================================================
 *  LOCATORS (no pn_id_xxx – those change every page load)
 * ============================================================ */
const priceInputs = (page: Page): Locator =>
  page.locator('xpath=//table/tbody/tr/td[7]/div/p-inputnumber/span/input');
  // Backup if XPath fails: page.locator('td p-inputnumber input');

const saveButton = (page: Page): Locator =>
  page.getByRole('button', { name: 'Save' });

  /* ============================================================
 *  HELPERS
 * ============================================================ */
function toNumber(text: string): number {
  return parseFloat(text.replace(/[^0-9.-]/g, '')) || 0; // "₹1,165.00" -> 1165
}

async function readPrice(input: Locator): Promise<number> {
  return toNumber(await input.inputValue());
}

async function setPrice(input: Locator, value: number): Promise<void> {
  await input.click();
  await input.press('Control+A');
  await input.press('Backspace');
  await input.pressSequentially(value.toFixed(2), { delay: 30 });
  await input.press('Tab'); // blur → PrimeNG updates value & "Change" button
  await expect.poll(() => readPrice(input)).toBe(value);
}

/* ============================================================
 *  TEST
 * ============================================================ */
test('Supplier RA Submission', async ({ page }) => {
  test.setTimeout(300_000); // more time because of multiple rounds

  //------------------------ Login --------------------------------------
  await page.goto('https://dev.purplrp.com/#/login', { waitUntil: 'domcontentloaded', timeout: 300_000 });
  await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('anurupadasgupta2904+Galaxy@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('52281f26');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('**/main/**', { timeout: 60000 });

  //------------------------ Open auction --------------------------------
  await page.goto('https://dev.purplrp.com/#/main/tender-management/transaction/reverse-auction');
  await page.getByRole('cell', { name: '3', exact: true }).click();
  await page.getByRole('button', { name: 'Edit' }).click();

  //------------------------ Update prices -------------------------------
  const inputs = priceInputs(page);
  await expect(inputs.first()).toBeVisible({ timeout: 30000 });
  const lineCount = await inputs.count();
  console.log(`Found ${lineCount} price lines`);

  for (let round = 1; round <= CONFIG.rounds; round++) {
    console.log(`\n===== Round ${round} of ${CONFIG.rounds} =====`);

    for (let i = 0; i < lineCount; i++) {
      const input = inputs.nth(i);
      const step = CONFIG.perLineDecrement[i] ?? CONFIG.decrement;

      const current = await readPrice(input);
      const next = +(current - step).toFixed(2);

      if (next <= 0) {
        console.log(`Line ${i + 1}: skipped (would become ${next})`);
        continue;
      }

      await setPrice(input, next);
      console.log(`Line ${i + 1}: ${current.toFixed(2)} -> ${next.toFixed(2)}`);
    }

    if (CONFIG.saveEachRound) {
      await saveButton(page).click();
      await page.waitForTimeout(CONFIG.waitBetweenRounds); // let bid post & table refresh
      await expect(inputs.first()).toBeVisible();           // make sure table is back
    }
  }


});