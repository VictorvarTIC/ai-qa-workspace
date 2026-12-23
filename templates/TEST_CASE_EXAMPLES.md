# Reference test cases (the quality bar)

Compare against these when reviewing cases. **The bar:** any step and expected result is clear
to someone opening the case for the first time, with no guessing. Format: `templates/TEST_CASES.md`;
rules: `templates/TEST_CASE_RULES.md`. All data below is fictional.

What makes a case reference-quality:
- Title = action + object + key condition.
- Preconditions: where (URL/screen), as whom (role), with what data (ids/values), in what state.
- Step: exact screen/button or method + path; full values; terms spelled out.
- **API step:** request body in the step; response body in the expected result.
- **DB check:** the query in the step; what it must return in the expected result.
- A final, separate expected result.

---

## TC-UI — Save deposit and withdrawal country lists independently

- **Priority:** P1 · **Type:** Functional

### Preconditions
- Admin panel, payment-method card, "Countries" tab, "Same as deposit" toggle off.
- Logged in as an admin. The country reference contains AAA, BBB, CCC.

### Steps
1. Open the Countries tab of the method card. — *Expected:* the tab opens; the toggle is off; both multiselects (Deposits, Withdrawals) are editable.
2. In "Countries (Deposits)" select AAA and BBB. — *Expected:* chips AAA, BBB shown; counter "2 selected".
3. In "Countries (Withdrawals)" select CCC. — *Expected:* chip CCC shown; counter "1 selected".
4. Click Save. — *Expected:* save request returns HTTP 200/204; a success toast appears.
5. Reload and reopen the tab. — *Expected:* Deposits = AAA, BBB; Withdrawals = CCC.

### Final expected result
Deposit and withdrawal country lists are saved independently and survive a reload.

---

## TC-API — Save a per-currency limit with valid from/to

- **Priority:** P1 · **Type:** Functional

### Preconditions
- Backoffice API, staging. Logged in as an admin. Method id = 4; currency USD exists.

### Steps
1. Send `POST /methods/4/currencies` with body `{"currency":"USD","from":10,"to":1000}`. — *Expected:* HTTP 200/204; body echoes `{"currency":"USD","from":10,"to":1000}`.
2. Send `GET /methods/4` and find the USD limit. — *Expected:* the response contains `{"currency":"USD","from":10,"to":1000}`.
3. Check the DB: `SELECT currency, min_amount, max_amount FROM method_currency WHERE method_id=4 AND currency='USD';` — *Expected:* 1 row: `USD, 10, 1000`.

### Final expected result
The USD limit (10–1000) is confirmed on three levels: POST response body, GET, and the DB row.
