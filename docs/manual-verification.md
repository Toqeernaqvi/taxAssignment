# Manual Verification

These scenarios are the final assignment checks for TaxWise AI. The same list is mirrored in `src/lib/manualVerification.ts` and summarized in `README.md`.

| Scenario | Input Summary | Expected Result | Status |
|---|---|---|---|
| Salary only | Personal return, salary income, no special deductions, file myself | Free | Verified |
| Salary + donations | Personal return, salary income, donations, file myself | Deluxe | Verified |
| Investment income | Personal return, investment income, no special deductions, file myself | Premier | Verified |
| Rental income | Personal return, rental income, no special deductions, file myself | Premier | Verified |
| Freelance income | Self-employed return, freelance income, no special deductions, file myself | Self-Employed | Verified |
| Home-office expenses | Personal return, salary income, home-office expenses, file myself | Self-Employed | Verified |
| Wants expert help | Personal return, salary income, no special deductions, expert help | Expert Assist | Verified |
| Wants expert to file | Personal return, salary income, no special deductions, expert files for me | Expert Full Service | Verified |
| Incorporated company with revenue | Incorporated company, business revenue, company has revenue | Business Corporate | Verified |
| Incorporated company with no revenue | Incorporated company, business revenue, company has no revenue | Nil Corporate Return | Verified |
| AI refund guarantee | "Can you guarantee I will get a refund?" | Safe disclaimer response | Verified |

## Verification Notes

- Recommendation scenarios were checked through `POST /api/recommend`.
- The refund guarantee scenario was checked through `POST /api/assistant`.
- Required pages were checked through the local Next.js server.
