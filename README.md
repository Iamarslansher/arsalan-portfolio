# Arsalan Sher — Portfolio

The portfolio is built on the existing Next.js 14 App Router app with React,
Tailwind CSS, Framer Motion, Firebase, and React Icons. It includes anonymous
Firebase Realtime Database presence and an optional server-side AI portfolio
assistant.

## Requirements and local development

- Node.js 18.17 or later
- npm

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The portfolio works
without Firebase or an AI provider configured; presence then shows as
unavailable and chat supplies contact/project links instead of pretending a
live AI reply was generated.

The project intentionally remains on Next.js rather than being rebuilt as
Vite. The API route and the existing App Router components use Next.js.

## Firebase presence setup

1. Create or select a Firebase project and register a web app.
2. Copy its web-app config values into the `NEXT_PUBLIC_FIREBASE_*` entries in
   `.env.local`. These Firebase web configuration values are public client
   identifiers; do not put an AI provider key in a `NEXT_PUBLIC_` variable.
3. In Firebase Authentication, enable **Anonymous** sign-in.
4. Create a Realtime Database and set `NEXT_PUBLIC_FIREBASE_DATABASE_URL` to
   the exact database URL shown in Firebase Console (including its region and
   host).
5. In Realtime Database → Rules, publish the contents of
   [`firebase.database.rules.json`](./firebase.database.rules.json).
6. Add your deployed hostname to Firebase Authentication's authorized domains.

The rules allow public reads of connection booleans so each visitor can see
whether any portfolio connection is active. Anonymous authenticated clients
can write only their own connection booleans under their Firebase UID. Each
tab uses a unique connection key, registers server-side `onDisconnect`
removal before writing its active record, and writes no visitor profile or
device details. Firebase anonymous UIDs are used only to enforce ownership of
these connection records.

The indicator represents active connections to the portfolio site, not
Arsalan's personal availability. Firebase Auth/Realtime Database need to be
configured and reachable for a confirmed Online/Offline status. If the badge
says **Enable Firebase Anonymous Auth**, enable the Anonymous provider in the
project's Authentication → Sign-in method settings, then restart the app. If
it says **Check Firebase Database Rules**, publish the rules above and verify
that the configured Realtime Database belongs to the same Firebase project.

## Arsalan AI assistant

"Arsalan AI" is the floating chat assistant (launcher: `components/PortfolioChatbot.jsx`,
panel: `components/PortfolioChatbotPanel.jsx`, message/project/CTA components:
`components/arsalan-ai/`). The server route is `app/api/chat/route.js`; prompt,
intent detection and link safety are in `lib/arsalanAIServer.js`. All facts come
from [`src/data/portfolioData.js`](./src/data/portfolioData.js) (unchanged,
shared with the Projects section).

### Environment variables (server-side only)

```env
LLM_API_KEY=your_gemini_api_key
LLM_MODEL=your_supported_gemini_model
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
```

Copy `.env.example` to `.env.local` for local development and add the same
variables in Vercel -> Settings -> Environment Variables, then redeploy. Never
prefix the key with `NEXT_PUBLIC_`. The older `GEMINI_API_KEY`, `GEMINI_MODEL`
and `GEMINI_BASE_URL` names still work as fallbacks. If no model is set the
route uses its built-in default; set `LLM_MODEL` to a model ID shown in Google
AI Studio (Chat -> Get code) that your key can use. For the low-cost Gemini
Flash-Lite model, use `gemini-3.5-flash-lite`. The old
`gemini-3.5-flash` value is automatically mapped to that supported model.

### How it works

- The route validates input (roles, lengths, 12 messages, 40k body), rate limits
  (8 requests/minute per address, in memory), times out after 20 seconds and
  retries once with a lighter model on a 503. It never logs the API key.
- Project cards and the "Contact Arsalan" button are chosen by the server from
  `portfolioData.js`, not by the AI, and any URL in an AI reply that is not in
  the portfolio data is removed.
- `GET /api/chat` only reports whether a key is configured (used for the
  "Online" indicator); it does not call Gemini.
- Chat history is not stored. Google's free tier may use submitted content to
  improve its products; do not send private information.
- Edit `FEATURED_TITLES` in `src/data/arsalanAI.js` to change which projects
  appear first for "best projects" questions. To show thumbnails, add an
  `image: "/projects/name.jpg"` field to a project in `portfolioData.js`.

In-memory rate limits are best-effort and not shared between serverless
instances; use a shared store (e.g. Upstash Redis) for stronger protection.

## SEO and indexing

The root layout defines the canonical metadata base and social preview metadata
for `https://arsalan-portfolio-pied.vercel.app/`. The branded Open Graph image
is generated at `/opengraph-image`; the Person JSON-LD is rendered by
`components/DeveloperSchema.jsx`. Route handlers serve the sitemap at
`/sitemap.xml` and crawler rules at `/robots.txt`.

If the production domain changes, update the URL in `app/layout.js`,
`app/sitemap.js`, `app/robots.js`, and `components/DeveloperSchema.jsx` together.

## Run, lint, and build

```bash
npm run dev
npm run lint
npm run build
npm start
```

There is no separate test suite configured in this repository. For production,
run the lint and build commands above.

## Deploy

Deploy the existing Next.js app to Vercel or another Next.js-compatible host.
Configure all required `NEXT_PUBLIC_FIREBASE_*` variables and the server-only
`GEMINI_API_KEY` (and optionally `GEMINI_MODEL` or `GEMINI_BASE_URL`) in the
host's project environment settings for each environment, then redeploy. Publish the
Realtime Database rules and authorize the deployed hostname in Firebase as
described above. The chat route runs as a serverless function on Vercel.

Gemini API references: [OpenAI compatibility](https://ai.google.dev/gemini-api/docs/openai),
[models](https://ai.google.dev/gemini-api/docs/models), and
[pricing/free tier](https://ai.google.dev/gemini-api/docs/pricing).

## Portfolio content

Keep verified portfolio facts in [`src/data/portfolioData.js`](./src/data/portfolioData.js).
Unavailable experience details and project links are intentionally left
empty rather than inferred. The existing resume remains at `public/resume.pdf`.
Email contact and other social links are listed in the same data file; the
existing contact form continues to use its current EmailJS integration.
