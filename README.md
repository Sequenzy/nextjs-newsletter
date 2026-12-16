# Dispatch · Next.js Newsletter & Archive Starter

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSequenzy%2Fnextjs-newsletter&env=SEQUENZY_FORM_ID&envDescription=Public%20ID%20of%20your%20published%20Sequenzy%20form&envLink=https%3A%2F%2Fdocs.sequenzy.com%2Fwidgets%2Fsignup-form)

A clean Next.js App Router newsletter landing page and issue archive powered by [Sequenzy](https://www.sequenzy.com). No API key or database required.

## Setup

1. Publish a signup form in Sequenzy under **Pages & Forms → Forms** and copy its public ID from the embed snippet (`/forms/<ID>/embed.js`).
2. Set `SEQUENZY_FORM_ID` when deploying to Vercel (or in `.env.local` locally). Leave it empty to run in local demo mode.
3. Optionally set `SEQUENZY_ARCHIVE_URL` to your Sequenzy public campaign archive URL to link readers to all past issues.

## Development

```bash
npm install
npm run dev
npm run build
```

See the [Sequenzy signup form documentation](https://docs.sequenzy.com/widgets/signup-form).
