# Writing notes

For each article, three lines: what it is about, what you cut, what was hard.

## Article 1: The night a retry loop ate my queue

- About: I wrote about fixing the wrong website URL after deploying my Next.js portfolio to Vercel.
- Cut: I removed repeated details about checking the Vercel dashboard and environment variables.
- Hard: The hardest part was understanding how NEXT_PUBLIC_SITE_URL works and why the correct environment variable name matters.

## Article 2: A cursor that forgot where it was

- About: Queue Doctor reported the same 50 stuck jobs four times because I paged by rows kept, not rows read.
- Cut: twenty minutes of reading about distinct that led nowhere.
- Hard: keeping it short. The bug was one line and the story wanted to be longer.
## Article 3: Fixing Playwright Chromium Installation Error

- About: I wrote about fixing a Playwright Chromium installation error caused by low disk space on the C: drive.
- Cut: I removed repeated explanations about the disk space problem and environment variables.
- Hard: The hardest part was explaining why Playwright needed separate browser and temporary file locations.

## Fixing npm Commands Blocked by PowerShell

About: How I fixed PowerShell blocking npm commands by using `npm.cmd`.

Cut: Repeated explanation about npm being installed and the project setup not being broken.

Hard: Explaining why `npm.cmd` worked without changing the PowerShell execution policy.
