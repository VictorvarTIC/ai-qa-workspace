import { test } from '@playwright/test';
import { DepositPage } from '../pages/deposit.page';

// Boundary + negative cases, driven by a table. Limits are 10..5000 for this fictional app.
const cases: { name: string; amount: string; accepted: boolean }[] = [
  { name: 'minimum', amount: '10.00', accepted: true },
  { name: 'maximum', amount: '5000.00', accepted: true },
  { name: 'just below minimum', amount: '9.99', accepted: false },
  { name: 'just above maximum', amount: '5000.01', accepted: false },
  { name: 'zero', amount: '0', accepted: false },
  { name: 'negative', amount: '-1', accepted: false },
  { name: 'extra decimal places', amount: '10.001', accepted: false },
];

for (const c of cases) {
  test(`deposit ${c.name} (${c.amount}) is ${c.accepted ? 'accepted' : 'rejected'}`, async ({ page }) => {
    const deposit = new DepositPage(page);
    await deposit.open();
    await deposit.submitAmount(c.amount);
    if (c.accepted) {
      await deposit.expectAccepted();
    } else {
      await deposit.expectRejected();
    }
  });
}
