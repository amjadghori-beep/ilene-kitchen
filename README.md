# Ilene Kitchen — revised website

This is an updated copy of the existing Next.js website for www.ilenekitchen.com. It is not yet deployed. The source repository remains amjadghori-beep/ilene-kitchen and the existing Vercel project remains ilene-kitchen. No DNS changes are needed.

## 1. Create and configure the tour request form (required)

1. Go to https://formspree.io/ and create/sign in to your account.
2. Create a new form named **Ilene Kitchen – Tour Requests**.
3. Configure and verify the notification email address you want to use. Check spam and quarantine folders if needed.
4. Copy the exact endpoint displayed in the form's integration instructions (format: https://formspree.io/f/your-form-id).
5. In the existing Vercel project, open Settings → Environment Variables. Add:
   - Name: NEXT_PUBLIC_FORMSPREE_ENDPOINT
   - Value: the actual endpoint copied from Formspree
   - Environments: Preview and Production
6. Save the setting. Environment variable changes take effect on a new deployment.
7. In Formspree, review spam protection, notification delivery, submission retention and applicable plan limits. Check the Inbox as well as Spam/Over Limit after tests. If using domain restrictions, allow the correct production and authorized preview domains.

Do not enter your password or authentication token into this setting. The form endpoint is a public identifier used by the browser. Do not use the example placeholder.

**If the endpoint is missing or invalid, the website deliberately displays a prominent telephone fallback rather than an unusable form.** The actual inquiry form becomes available once the correct environment variable is set and a new build is deployed. Formspree must be configured successfully before the live email delivery can be verified.

## 2. Safely deploy with GitHub and Vercel

Keep the original ZIP and the existing production deployment as backups.

1. Extract this archive to a new local directory.
2. In the existing GitHub repository, create a branch (for example website-tour-update), separate from the production branch.
3. Upload/commit the extracted project contents at the repository root (not as a nested folder). Replace the existing app folder files, package.json and postcss.config.mjs, and include the new package-lock.json, public/images/*.webp, README.md, .env.example and .gitignore. Keep the existing repository identity; do not create another project or change DNS. The old .jpg images are no longer used and may be left in the repository.
4. Vercel should create a Preview deployment from the new Git branch if the repository is connected. Check the build and visit that preview. If the environment variable was set after the build, redeploy the preview.
5. Submit one labeled test inquiry from the preview using an email address you control. Confirm that:
   - the visitor receives the on-page success message;
   - an entry appears in the correct Formspree submission dashboard;
   - the intended inbox receives the notification;
   - the phone option works and the form behaves well on your mobile device.
6. Only after a passing real integration test, merge the branch into the repository's production branch. Check the resulting Vercel Production deployment and repeat an end-to-end test on www.ilenekitchen.com/#tour. If a production problem occurs, use the previous deployment through Vercel's rollback workflow.

Vercel plan note: the dashboard screenshot showed Hobby. Vercel's Hobby plan is restricted to personal/noncommercial use; review a suitable commercial hosting plan before production deployment.

## 3. Optional Google Analytics 4

The website includes optional GA4 instrumentation. It is disabled by default; no analytics measurement ID has been supplied.

After configuring your Google Analytics property and reviewing privacy and consent requirements, set NEXT_PUBLIC_GA_MEASUREMENT_ID to your own measurement ID (G-...) in Vercel and redeploy. Configure the corresponding GA4 key event: generate_lead.

Events:
- tour_click: a tour CTA
- tour_form_start: first field change per inquiry
- generate_lead: provider-confirmed successful submission only
- phone_click: click-to-call
- directions_click: map link

Do not add names, emails, phone numbers or free-form inquiry text to event parameters. Review your privacy notice and consent configuration before enabling analytics. Funnel events will start collecting only after setup; no historical analytics are reconstructed.

## 4. Local development (optional)

Use Node.js 20.9+ (current supported LTS recommended).

    npm ci
    npm run dev

Open http://localhost:3000. For a configured form create .env.local from .env.example with your actual endpoint. Do not commit private credentials or .env.local. Never use real visitor contact data for local tests.

    npm run build
    npm run start

## 5. What's changed

- Local-service headline, real kitchen interior hero photo, clear tour buttons throughout and fixed mobile call/tour actions.
- Approved pricing: $300/year membership; $150/month for 5 hours; $30/hour additional; $200 security deposit; no rollover. Separate charges and additional storage details are disclosed.
- Food truck commissary and commercial kitchen audience sections, gallery, FAQs and location details.
- Simplified five-field tour form; three required fields (name, email, business type), optional phone and notes. Browser validation, loading/duplicate-click prevention, error state preserving entries, confirmed success message, honeypot spam protection, and phone fallback.
- SEO: updated title/description, canonical, social metadata, local business structured data, sitemap and robots.txt.
- All six user-provided photos optimized to WebP. No invented photos, reviews, testimonial claims or new licensing guarantees.
- Upgraded from unsupported Next.js 14.2.3 to patched Next.js 16.5.2 with React 19.3.1 and deterministic package-lock.json.
- Styles use standard responsive CSS (no Tailwind dependency required).

## Before launch

Verify that all terms and listed services remain current, including storage, water/waste services and license documentation assistance. Review your complete privacy policy and applicable notice/consent practices. Add real testimonials or reviews and verified equipment details when available. This revision does not add unverified testimonials, live booking slots, payment processing, or a CRM.

## Testing

The source builds locally. Desktop and mobile browser checks were completed using a local-only test environment. Form tests use intercepted synthetic responses, not a live Formspree form. Real email notification and dashboard storage remain to be verified against your configured endpoint before going live.
