# Site and outreach

A personal website and outreach tool built with Next.js. It includes my portfolio, projects, articles, proposal pages, an honest visitor counter, tracked links and a private dashboard.

## What the site is

This is my personal portfolio website. It introduces me, shows my web development projects, shares technical articles and presents website proposals. It also includes privacy-conscious visitor tracking and a private dashboard.

## The live link

[https://site-and-outreach-ebon.vercel.app/](https://site-and-outreach-ebon.vercel.app/)

## Two screenshots: phone and laptop

- Phone screenshot: `docs/screenshots/phone.png`
- Laptop screenshot: `docs/screenshots/laptop.png`

## The four design decisions, with reasons

1. **Typography:** Literata serif font makes the content comfortable to read.
2. **Spacing:** Seven spacing variables keep gaps consistent across the website.
3. **Colours:** A green paper palette gives the website a consistent appearance and readable contrast.
4. **Responsive design:** Smaller heading sizes and adjusted spacing improve the layout on mobile screens.

## How tracking works

The website records eligible visitor page views and tracked link clicks. It uses filtering rules to avoid counting certain automated or owner activity as normal visitor activity.

## What is filtered and what is not

Robot traffic, empty user agents, prefetch requests, HEAD requests and the site owner's visits are filtered from visitor statistics. Eligible human page views and tracked link clicks are recorded.

## Running the project locally

```text
npm install
npx playwright install chromium
npm run doctor
npm run dev
npm test
npm run design-check
```

The site runs at http://localhost:3000.

The unit tests need no database. They run SQL in a small Postgres instance during the test run.

Never commit `.env.local`. Copy `.env.example` to `.env.local` and fill it in.