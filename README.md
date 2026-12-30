# Krishna Chandra Portfolio

A responsive professional portfolio built with Next.js, TypeScript, and Tailwind CSS. It presents Krishna Chandra’s performance engineering career, selected enterprise programmes, digital services, and HeatoMeter, an independently developed Android app.

## Portfolio highlights

- Home page introduction, experience summary, HeatoMeter product spotlight, engineering outcomes, and service categories.
- About page profile details and a separate HeatoMeter showcase with links to the live app and Google Play.
- Experience page grouped by organisation and designation, with month-based tenure and total experience calculated from the role dates in `src/content/experience.ts`.
- Projects and insights pages generated from content data. HeatoMeter has a detailed project page at `/projects/heatometer/`.
- A light, water-inspired glass visual theme implemented with CSS in `src/app/globals.css`.
- Static sitemap generated from the site routes, project slugs, and insight slugs.

## Routes

| Route | Content |
| --- | --- |
| `/` | Home and HeatoMeter spotlight |
| `/about/` | Profile, career summary, and product ownership |
| `/experience/` | Experience history and calculated tenure |
| `/expertise/` | Performance engineering expertise |
| `/services/` | Creative, web, and Android app services |
| `/projects/` | HeatoMeter and selected enterprise programmes |
| `/projects/[slug]/` | Project details |
| `/insights/` | Engineering articles |
| `/insights/[slug]/` | Article details |
| `/contact/` | Contact form and professional links |
| `/privacy/` | Portfolio privacy information |

## Run locally

Install the dependencies and start the Next.js development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to `.env.local` when you need to configure the site URL, contact endpoint, or analytics ID. The example contact endpoint is a placeholder; use the deployed Worker URL for contact form delivery.

## Useful commands

```bash
npm run dev       # Start the local development server
npm run typecheck # Check TypeScript types
npm run test      # Run Vitest tests
npm run build     # Build the static site into out/
```

The Next.js configuration uses static export and trailing slashes. `NEXT_PUBLIC_BASE_PATH` can be set when hosting under a repository subpath; leave it unset for the custom domain at the site root.

## Deploy to GitHub Pages with Mailjet contact delivery

The portfolio is exported as a static GitHub Pages site. The contact form sends requests to the separate Cloudflare Worker in `cloudflare-worker/`, which keeps Mailjet credentials in server-side secrets.

1. In `cloudflare-worker/`, install its dependencies and copy `.dev.vars.example` to `.dev.vars` for local Worker testing.
2. Log in to Cloudflare and run `npm run deploy` from `cloudflare-worker/`. Note the deployed Worker URL, such as `https://krishnachandra-com.<account>.workers.dev`.
3. In the Cloudflare Worker dashboard, add these encrypted runtime secrets: `MAILJET_API_KEY`, `MAILJET_SECRET_KEY`, `MAILJET_SENDER_EMAIL`, `MAILJET_SENDER_NAME`, and `CONTACT_TO_EMAIL`.
4. The form defaults to `https://krishnachandra-com.krishnachandraofficial.workers.dev/contact`. To use another Worker in GitHub Pages, create a repository variable named `CONTACT_ENDPOINT` with its full `/contact` URL. The workflow maps it to `NEXT_PUBLIC_CONTACT_ENDPOINT` at build time.
5. The GitHub Pages workflow validates TypeScript, builds the static `out/` folder, and publishes it when changes are pushed to `main` or when the workflow is manually started.

The Worker accepts submissions from `krishnachandra.com`, `www.krishnachandra.com`, and local development. Add another origin to `cloudflare-worker/wrangler.jsonc` before deploying if needed.

## Environment variables

- Root `.env.local` contains browser-safe settings: `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_CONTACT_ENDPOINT`, and optional `PUBLIC_ANALYTICS_ID`.
- For GitHub Pages, configure `CONTACT_ENDPOINT` and `PUBLIC_ANALYTICS_ID` as repository variables.
- `cloudflare-worker/.dev.vars` is only for local Worker testing. Never commit real credentials.
- In production, add all five Mailjet values as Cloudflare Worker runtime secrets. Do not add them to GitHub Pages or expose them as browser variables.
