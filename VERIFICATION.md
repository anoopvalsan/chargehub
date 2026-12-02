# Verification

Production static export built successfully with Next.js 14.2.35. TypeScript strict mode, unused local checks and unused parameter checks passed. All five pages have one H1 and all internal href/src paths resolve in the export.

## Lighthouse

Mobile Lighthouse, simulated throttling, local static export served with gzip and 10-minute cache headers to approximate GitHub Pages delivery. Scores vary with network, device and hosting. These are measured local scores, not a guarantee of field performance.

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 94 | 100 | 100 | 100 |
| Models | 98 | 98 | 100 | 100 |
| Services | 100 | 100 | 100 | 100 |
| About | 97 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |

The Models heading sequence was corrected after its initial audit score of 98. All categories already exceed the requested 90 threshold.

## Browser checks

Reviewed Home, Services and About at 360px and desktop at 1440px. Checked mobile navigation, two-model comparison, required form errors, successful mailto draft preparation and console logs for the enquiry flow (no errors). The form test used synthetic example.com data and did not send an email. No horizontal page overflow was observed at 360px in reviewed layouts.

## Deployment

GitHub repository: https://github.com/anoopvalsan/chargehub
Custom domain: ev.zedqhub.com
DNS-only CNAME: anoopvalsan.github.io
GitHub Actions builds and deploys the static export.

## Remaining business setup

Replace labelled demonstration content and verify the contact mailbox, showroom address, hours, inventory, prices and team details before accepting real enquiries. See README.md for the Next.js 14 security scope and upgrade guidance.
