# Nexdice Solution
Responsive Next.js agency website with React, TypeScript, Tailwind CSS and a contact API.

## Run locally
Requires Node.js 20+.
```sh
npm install
npm run dev
```
Open http://localhost:3000. Local contact submissions are saved in `data/inquiries.jsonl` (not publicly served).

## Production
Run `npm run build` and `npm start`, or deploy to a Next.js host. Configure `CONTACT_WEBHOOK_URL` in the environment to a trusted endpoint that accepts JSON POST requests and persists or delivers inquiries. Optional `CONTACT_WEBHOOK_TOKEN` is sent as a bearer token. Without a webhook, production contact submissions intentionally return an error rather than falsely reporting success. Add rate limiting, spam protection, privacy notice and a retention policy before public launch. No email delivery or database is preconfigured. Confirm actual service capabilities and qualified accounting personnel before publishing. Replace brand artwork or add verified contact details as needed. No invented testimonials or client statistics are included.
