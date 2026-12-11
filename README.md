# Majid Memari — AI teaching, workshops and mentorship

Personal website for **Majid Memari**, presenting his independent AI courses, practical workshops, mentorship and professional background. The canonical public address is [www.majidmemari.com](https://www.majidmemari.com).

The site uses Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4 and Vercel AI SDK 6. Its current presentation uses a light background, dark typography and teal/blue accents. AI Solution Studio is the featured course. Public course identity does not depend on a university affiliation or historical course number. Exact dependency versions are recorded in the lockfile.

## Main experiences

The Teaching directory links to public course and workshop demos. Each overview summarizes its audience, learning outcomes and scope. AI Solution Studio has a separate Cedar Desk demo, and its participant research workflow uses its own access controls. Other sections cover projects, research, professional background and contact.

## Development

Use a supported Node.js version satisfying `package.json` (Node 20 or later). The test runners use Node's TypeScript hooks and require a recent Node 22 release or Node 24.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Public overviews and self-contained demos work without AI credentials or email delivery. The teaching workspace holds full course materials and institutional delivery packages. Follow the [public course format](docs/public-course-format.md) when adding a preview. The catalog supplies the teaching directory and public course sitemap entries.

## Environment configuration

AI calls use Vercel AI Gateway with server-side Vercel OIDC or `AI_GATEWAY_API_KEY`, as appropriate for the environment. Do not expose credentials or access codes through `NEXT_PUBLIC_` variables.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL; defaults to `https://www.majidmemari.com` |
| `WORKSHOP_TA_MODEL` | Model override for the participant workshop assistant |
| `WORKSHOP_TA_CODE` | Required for access to the participant workshop assistant |
| `AI_CHAT_MODEL` | Floating site guide model; default `openai/gpt-oss-20b` |
| `CONTACT_CLASSIFY_MODEL` | Contact classification/onscreen acknowledgment model; default `openai/gpt-oss-20b` |
| `AI_GATEWAY_API_KEY` | Server-only Gateway authentication when needed |
| `RESEND_API_KEY` | Enables email delivery for contact submissions |
| `RESEND_FROM_EMAIL` | Verified Resend sender |
| `CONTACT_TO_EMAIL` | Private recipient inbox; required and never rendered publicly |

Contact links open one native inquiry dialog on the current page. The original `/?inquiry=…` links also work. Topic links prefill the message; opening the dialog never sends it. The website chatbot links to the same form. `GET /api/contact` reports delivery availability without exposing addresses. All three delivery variables are required. If unavailable, the form reports it and offers LinkedIn; there is no log-only success or public email fallback. Only a provider-accepted response returns success. AI chat itself does not send an inquiry.

## Validation

Run `npm run build`, serve the build with `npm run start`, and check the shared course format with `python3 scripts/check-course-overviews.py http://localhost:3000`. Open each demo and verify that old lesson URLs and course downloads are no longer served. Check the public simulation and the separate participant access flows when making changes to those features.

## Deployment

Deploy this site from its root using the existing Vercel project and `npm run vercel-build`. Verify the public domain, the Teaching directory and the visitor demos after each release.
