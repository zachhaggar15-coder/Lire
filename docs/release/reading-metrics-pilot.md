# Optional Android reading metrics pilot

## Before enabling

Off unless `NEXT_PUBLIC_READING_METRICS=1` is supplied at build time. Do not
set in production until the privacy and age-appropriate-design review and
Google Play Data safety declaration are updated for optional App activity /
App interactions (Analytics), and the updated disclosure is ready to ship.
The previous Play worksheet describes the version without this feature. This
pilot does not restore the historical event table or its identifiers. No ads
SDK, cross-app tracking, country, attribution, receipts or reading content.
Do not send these events to Google Ads or join against billing records.

Enable only in an isolated preview first, on a separate Supabase project.
The server uses the existing service-role-only daily count function and
scheduled retention (400 days). Check that the database and shared Redis
are configured for the intended environment, and that the maintenance job
is running. The privacy page adds its disclosure only when the flag is on.
Update the policy effective date when publishing the changed privacy notice.

## What to measure

Android Settings → Account and app → Share reading stats is off by default.
A reader explicitly completing a reading after opting in contributes at most
once per browser storage area. Returning with the app visible on a subsequent
UTC day, within seven days of completion, contributes a second count.
These are approximate totals reported by consenting installs, not a count of
people or a campaign-level retention rate. Clearing storage can reset the
local state; offline submissions can be missed. There is no per-user join, no
install denominator, and no paid/organic split. Wait seven days after a test
cohort before interpreting returns. In a single-market paid pilot, compare
overall activity to a pre-test baseline, not as exact ad attribution.

Read results with an aggregate query:
```sql
select day, metric, count
from public.sorlio_ops_counters
where metric in ('reading.first_completion', 'reading.return_within_week')
order by day, metric;
```

## Smoke test before rollout

* Browser or Android with the flag off: no control and no outbound event.
* Play-installed Android, flag on: complete a text with the switch off and
  confirm neither total changes. Opt in from Settings, finish another text and
  expect one first reading. Repeat the action or reload and expect no duplicate.
* Open the app on another day within a week and expect one return. Open it
  again and check no duplicate. Turning off the switch must stop new reports.
* Verify checkout separately with a Play licence tester using the test
  payment method, then check entitlement and restore. Test charges are not
  evidence of a real ad-attributed sale; inspect Play Orders and the separate
  purchase action in Google Ads for reporting.
