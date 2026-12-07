# Optional Sorlio funnel counts and paid-sales report

Both flags are disabled unless explicitly set to `1` at build and runtime:
`NEXT_PUBLIC_SORLIO_FUNNEL_WEB` for verified browser contexts, and
`NEXT_PUBLIC_SORLIO_FUNNEL_ANDROID` for the installed Android app. Keep the
prior `NEXT_PUBLIC_READING_METRICS` flag off during this pilot. It controls a
different Android opt-in; a previous choice does not enable the new scope.

## Before enabling
- Publish the matching privacy notice. Review optional collection against the
  web privacy requirements that apply and Google's Data safety declaration.
  Do not enable the Android flag until the Play declarations are confirmed to
  match the implemented scope and the Play-installed test passes.
- Test in a non-production deployment on both surfaces: off/default makes no
  analytics request and no analytics markers; opt-in records the expected daily
  aggregate; opt-out clears local markers and stops future requests. An
  unidentified Android browser/app does not report. Do not enable globally on
  the strength of a simulated browser or QA purchase.
- Keep the preview and production test counts separate. The legacy production
  analytics events table is not used. This path uses the existing service-only
  aggregate counter; no database migration or row-level personal data.

## Reading the report
```sql
select day, metric, count
from public.sorlio_ops_counters
where metric like 'funnel.%' and day >= current_date - 28
order by day, metric;
```

These are opt-in totals, not a chain of identified people. The first and return
are counted once after opting in and may fall on different UTC dates. Compare
mature periods (allow seven additional days after first-reading enrolment); do
not call a simple weekly return-to-first ratio a cohort retention rate. Upgrade
views, Play Store clicks and checkout attempts are at most once per UTC day on
each opted-in device/browser context, not unique paying customers. The checkout
event means the app called the Play payment sheet; it does not prove the sheet
loaded, a payment succeeded, or a subscription was charged. Local reset,
withdrawal/re-opt-in, and blocked/lost requests affect completeness. Known and
unidentified Android traffic is not folded into Web counts.

Use [Google Play financial reports](https://support.google.com/googleplay/android-developer/answer/6135870/download-and-export-monthly-reports)
as the independent paid-sales measure: compare the same dates for Sorlio's
subscription product, using charged transactions and treating refunds/chargebacks as
deductions; identify initial sales separately from renewals only where the report
or matched Play order type supports it. Exclude licence-test orders, gifts,
grants, trial starts, and other zero-price entries. Do not export order identifiers
to analytics or merge financial records with reading activity. Entitlements,
verified purchase tokens, restores and billing notifications are not evidence of an
initial cash payment, and are not used for paid conversion or ad attribution.
When paid reports are unavailable, label paid sales unverified, not zero.
