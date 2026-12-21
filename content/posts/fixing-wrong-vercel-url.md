After deploying my Next.js portfolio to Vercel, the actual website URL was not showing properly in the preview.

## The problem
My actual website url was not showing.
## What I tried
Environment variable setting in deployed version of website.
## What worked and why
 NEXT_PUBLIC_SITE_URL  of my current deployed site that add as a key.

## What I would do differently

After I deployed my next.js portfolio to Vercel, I noticed that the website URL was not showing correctly in some places. At first i thought this was normal because everything had worked fine during local development. But after checking the live website and reviewing my settings I realized that the production url needed to be configured properly.

During development my portfolio used localhost:3000 as the base address which worked fine on my computer. After deploying the project to Vercel i noticed that some generated links and site metadata were not using the production domain I expected. Some of them still showed the local development URL or an incomplete address. At first i thought Vercel would automatically update every URL but after checking the project settings, I realized that I needed to configure the production URL in my application.I opened my Vercel dashboard and found my project. I clicked the three dots and opened the project settings. Then I went to the Environment Variables section to check the key I had added earlier. I looked at the variable name carefully and compared it with the correct name I needed to use. During this check I found that I had typed one letter incorrectly in the variable name. Because of this small mistake the application was not reading the correct variable.

To find out why the wrong URL was appearing, I checked how the website links were being generated. Next, I opened my Vercel dashboard selected my project, and checked its deployment details. I copied the production URL assigned to my project. Then I opened the setting tab and went to the Environment Variables section. After checking the existing variables, I noticed that the application needed a public site URL variable.  I added NEXT_PUBLIC_SITE_URL as the environment variable key and used my production website URL as its value. and pasted my production URL as its value. I also made sure to select the production environment which i made wrong in past deployment.I corrected the spelling of the variable name and checked its value again to make sure the production URL was correct. After making the changes i saved the variable and redeployed my project. This time, Vercel built the project again with the corrected environment variable. After deployment, I checked the website to see if the URL configuration was working correctly.

Setting NEXT_PUBLIC_SITE_URL to my production domain helped correct the url configuration. However the variable only works when the application code uses it to create links or metadata. 

This experience taught me how important it is to check environment settings before launching a project. Next time i will review my production domain and configure the required environment variables before the final deployment. I will also check the live website and social previews after deployment to make sure the correct URL is being used.