# ChargeHub

Five-page EV dealership marketing website for Kerala, built with Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion and lucide-react. Manrope is self-hosted at build time through next/font.

## Develop

Use Node.js 22 or later. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` and `npm run build` to validate. The production export is `out/`.

## Deployment

GitHub Pages was selected because every page is static and the enquiry form uses a validated mailto handoff. No application server, paid hosting or backend credentials are needed. `.github/workflows/deploy.yml` builds and deploys pushes to main. Pages source must be GitHub Actions. The custom domain is ev.zedqhub.com, with a DNS-only CNAME to anoopvalsan.github.io. Enable Enforce HTTPS once GitHub provisions its certificate.

## Content requiring business verification

Model names, price ranges, specifications, team profiles, owner stories, showroom hours, and contact mailbox are illustrative and labelled accordingly. Replace them with approved business data before using the website to collect sales enquiries. The map shows central Kochi, not a verified showroom. The example mailto address is hello@ev.zedqhub.com; configure and verify a real mailbox, then replace it in `components/contact-form.tsx` and `app/contact/page.tsx`. No enquiry is automatically sent or stored.

## Design and accessibility

Palette tokens live in `app/globals.css`; dark counterparts are provided without enabling an automatic dark theme. Reduced motion disables decorative motion. Navigation, comparison controls, validation errors and the email draft state use semantic elements and accessible labels. The form never claims an enquiry has been sent.

## Security scope

The requested Next.js 14.2.35 has upstream security advisories in npm audit. Only the static output is hosted; no Next.js server, server actions, middleware or image optimization endpoint runs in production. Keep the build environment private and trusted. Upgrade to a supported patched Next.js major before any future server deployment. Dependency audits should be reviewed periodically.

## Assets

Local SVG vehicle concepts are original placeholders. Photos are downloaded Unsplash placeholders: EV charging (photo-1593941707882-a5bba14938c7) and Kerala (photo-1602216056096-3b40cc0c9944). Replace with approved showroom and vehicle photography as available. `public/og.png` and `app/favicon.ico` are original brand placeholders.
