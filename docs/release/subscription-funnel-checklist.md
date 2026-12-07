# Sorlio subscription funnel: release and reporting

## Release checks

- In a clean browser without an account, open the home page, use the sample word lookup, then start A2 and finish the first lesson. Confirm the main route still works with optional analytics off.
- In the browser, open Premium. The main buying action should be the official Google Play listing for `app.sorlio.reader`. Existing subscribers can still sign in. Confirm there is no web checkout and no hard-coded claim about local pricing.
- Before enabling optional measurements, verify reject and opt-out produce no requests; opt-in sends only allowlisted event codes, does not attach account cookies, and records no reading content, account identifier, or purchase data in analytics. Use test-only infrastructure for positive ingestion checks; do not generate synthetic counts in production.
- On a Play-installed Android device with an authorised licence-test account, confirm Google Play shows the configured local recurring price. Verify cancellation, a successful test purchase with the always-approves test payment method, Premium unlock, then restore using the same test account. Verify that no test charge is counted as revenue. Do not use a real payment method. The browser smoke cannot substitute for this step.
- Compare the deployed Android measurement behaviour with the published Google Play Data safety declaration before enabling Android collection. Keep ads and prices unchanged during this release.

## Read the numbers in this order

1. Compare first completed reading and a subsequent reading within seven days, split only by supported platform. Wait until the full seven-day window has elapsed. Daily totals are not a linked cohort, not a conversion rate and not unique people.
2. Compare Premium views, outbound Play clicks (browser), and checkout starts (Android) as separate stage counts. A click is not an install; a checkout start is not a purchase. Browser and Android activity cannot be joined to the same person.
3. Get paid subscriptions, after refunds and excluding licence tests, from official Google Play commerce reporting. A backend-verified entitlement may be a test or a restore; do not use it as evidence of revenue. Do not attribute a purchase to an ad without a separately verified purchase conversion in Google Ads.
4. Compare consistent date windows before changing the offer: completion is the reader experience question, seven-day activity is the retention question, checkout starts are the upgrade question, and paid orders are the business outcome.

Google's billing test guide: https://developer.android.com/google/play/billing/test  
Google Play Data safety guide: https://support.google.com/googleplay/android-developer/answer/10787469
