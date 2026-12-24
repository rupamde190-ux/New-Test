
import { Page, Locator, expect } from '@playwright/test';


export async function selectLov(page: Page, dropdown: Locator, optionId: string) {
  await expect(page.locator('.progress-spinner')).toHaveCount(0, { timeout: 15000 });
  await expect(dropdown).toBeEnabled({ timeout: 15000 });
  await dropdown.click();

  const option = page.locator(`${optionId}:visible`);
  await option.waitFor({ state: 'visible' });
  await option.click();
}

/**
 * Selects a LOV (dropdown) option by its visible text, e.g. a value from a CSV.
 *
 * 1. Skips the step when the value is blank, so the page keeps its default.
 * 2. Opens the dropdown.
 * 3. If the list has a search box, types the value into it.
 * 4. Clicks the option whose text equals the value (ignoring upper/lower case
 *    and spaces at the ends). Fails clearly if no such option exists.
 *
 * Works even when the list opens below the bottom of the window.
 *
 * @example
 *   await selectLovByText(page, page.getByPlaceholder('Please Select Priority'), row.priority);
 */
export async function selectLovByText(page: Page, dropdown: Locator, value: string) {
  value = (value ?? '').trim();
  if (!value) return;

  await dropdown.click();
  const panel = page.locator('.p-dropdown-panel:visible, .p-select-overlay:visible').last();
  await panel.waitFor({ state: 'visible' });

  const search = panel.getByRole('searchbox');
  if (await search.count()) {
    await search.fill(value);
  }

  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const option = panel.getByRole('option', { name: new RegExp(`^\\s*${escaped}\\s*$`, 'i') });
  await expect(option, `LOV option "${value}" not found`).toHaveCount(1);

  // dispatchEvent clicks the option even if it is outside the visible window
  await option.dispatchEvent('click');
  await expect(panel).toBeHidden();
}

/**
 * Searches a LOV for a value, then picks the first result by its id.
 * Use it when the CSV holds only part of the option text (e.g. an item code).
 *
 * 1. Skips the step when the value is blank.
 * 2. Opens the dropdown and types the value into its search box.
 * 3. Waits until the first result (firstOptionId, e.g. '#itemCode0_0')
 *    contains the value, so it never clicks a stale result.
 * 4. Clicks it, even if the list opens below the bottom of the window.
 *
 * @example
 *   await selectLovFirstMatch(page, itemCodeDropdown, item.itemCode, `#itemCode${i}_0`);
 */
export async function selectLovFirstMatch(page: Page, dropdown: Locator, value: string, firstOptionId: string) {
  value = (value ?? '').trim();
  if (!value) return;

  await dropdown.click();
  const panel = page.locator('.p-dropdown-panel:visible, .p-select-overlay:visible').last();
  await panel.waitFor({ state: 'visible' });
  await panel.getByRole('searchbox').fill(value);

  const firstMatch = page.locator(firstOptionId);
  await expect(firstMatch, `No LOV option containing "${value}"`).toContainText(value, { ignoreCase: true });

  await firstMatch.dispatchEvent('click');
  await expect(panel).toBeHidden();
}

export function parseDateTime(value: string) {
  const m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})\s*:\s*(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error(`Invalid date format "${value}". Use dd/MM/yyyy : HH:mm`);
  return {
    day: Number(m[1]),
    month: Number(m[2]) - 1,
    year: Number(m[3]),
    hour: Number(m[4]),
    minute: Number(m[5]),
  };
}

async function goToMonth(calendar: Locator, year: number, month: number) {
  const monthText = (await calendar.locator('.p-datepicker-month').first().innerText()).trim();
  const yearText = (await calendar.locator('.p-datepicker-year').first().innerText()).trim();

  const currentMonth = new Date(`${monthText} 1, ${yearText}`).getMonth();
  const diff = year * 12 + month - (Number(yearText) * 12 + currentMonth);

  const btn =
    diff > 0
      ? calendar.locator('button.p-datepicker-next, button.p-datepicker-next-button').first()
      : calendar.locator('button.p-datepicker-prev, button.p-datepicker-prev-button').first();

  for (let i = 0; i < Math.abs(diff); i++) await btn.click();
}

async function setTimeUnit(picker: Locator, target: number, modulo: number) {
  const valueLoc = picker.getByText(/^\d{1,2}$/).first();
  const current = parseInt((await valueLoc.innerText()).trim(), 10);

  const upClicks = (target - current + modulo) % modulo;
  const downClicks = (modulo - upClicks) % modulo;

  const upBtn = picker.locator('button').first();
  const downBtn = picker.locator('button').last();

  if (upClicks <= downClicks) {
    for (let i = 0; i < upClicks; i++) await upBtn.click();
  } else {
    for (let i = 0; i < downClicks; i++) await downBtn.click();
  }
}

export async function selectDateTime(page: Page, input: Locator, value: string) {
  const { day, month, year, hour, minute } = parseDateTime(value);

  await input.click();
  const calendar = page.locator('.p-datepicker:visible').last();

  await goToMonth(calendar, year, month);
  await calendar
    .locator('td:not(.p-datepicker-other-month)')
    .getByText(String(day), { exact: true })
    .click();

  await setTimeUnit(calendar.locator('.p-hour-picker, .p-datepicker-hour-picker'), hour, 24);
  await setTimeUnit(calendar.locator('.p-minute-picker, .p-datepicker-minute-picker'), minute, 60);

  await page.keyboard.press('Escape');
}
