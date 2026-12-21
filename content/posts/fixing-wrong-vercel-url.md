After deploying my Next.js portfolio to Vercel, I noticed that the actual website URL was not showing correctly in the preview.

 At first, I thought this was normal, but after checking again, I found that my site URL configuration needed fixing.
 ## The problem
After deploying my Next.js portfolio to Vercel, I noticed that the actual website URL was not showing correctly in the preview. Initially, I thought this was normal, but after checking the Vercel settings, I realized that my site URL configuration needed fixing.
## What I tried
I checked the deployed website and reviewed the Vercel project settings to find why the wrong URL was appearing.
## What worked and why
Adding the correct production domain and setting the NEXT_PUBLIC_SITE_URL environment variable fixed the URL configuration.
## What I would do differently, I found that my site URL configuration needed fixing. 
Next time, I would check the production domain and environment variables before deploying my website. I would also verify the live website URL after deployment.