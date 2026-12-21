---
title: "Fixing Playwright Chromium Installation Error Caused by Low Disk Space"
date: "2026-12-20"
draft: true
---
## ## The problem

While working on my `site-and-outreach` project, I needed to run the design check using Playwright. Playwright required Chromium to open the website and test its pages. However, my project was saved on the E: drive, but Playwright was trying to install Chromium in its default location on the C: drive. My C: drive had very little free space, so the browser installation failed. The terminal showed an `ENOSPC: no space left on device` error. I tried installing Chromium again, but the same problem happened because there was not enough storage space on the C: drive.

## What I tried

After the first installation failed, I checked the error message in the terminal to understand what went wrong. It showed that the system had run out of space while writing the Chromium files. I also checked the available storage on my computer and saw that the C: drive had very little free space. Since my project was already saved on the E: drive, I decided to find out whether I could keep Playwright's browser files there too.

First, I tried the installation command again:

```powershell
npx.cmd playwright install chromium
```

However, Chromium still could not install because Playwright was using its default browser location on the C: drive. Repeating the same command did not solve the storage problem. I then looked into Playwright's browser installation settings and learned that its browser location could be changed with an environment variable. I also considered the temporary files created during installation, because those could use space on the system drive as well. This helped me understand that I needed to move both the browser installation location and the temporary installation files to the E: drive before trying again.
## What worked and why

After understanding the problem, I decided to use the E: drive for Playwright's browser files instead of the default C: drive location. First, I created a separate folder on the E: drive to store temporary installation files.

```powershell
New-Item -ItemType Directory -Force E:\PlaywrightTemp
```

Next, I changed the temporary folder location for my current PowerShell session by setting the `TEMP` and `TMP` environment variables.

```powershell
$env:TEMP = "E:\PlaywrightTemp"
$env:TMP = "E:\PlaywrightTemp"
```

After that, I configured Playwright to store its browser files on the E: drive. I used the `PLAYWRIGHT_BROWSERS_PATH` environment variable for this purpose.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = "E:\playwright-browsers"
```

This told Playwright where to install and look for its browsers. Now both the temporary installation files and browser files had locations on the E: drive instead of using the C: drive.

After setting these paths, I ran the Chromium installation command again.

```powershell
npx.cmd playwright install chromium
```

This time, the installation completed successfully. I also checked the installed browsers using:

```powershell
npx.cmd playwright install --list
```

The browser installation was listed under the E: drive location. Finally, I returned to my project folder and ran the design check.

```powershell
npm.cmd run design-check
```

The command successfully measured my website pages and generated the `design-report.json` file. Moving the browser and temporary file locations to the E: drive solved the storage problem because Playwright no longer needed to use the nearly full C: drive for those files. 
## What I would do differently

This experience taught me that checking available storage space is important before installing tools and their required browsers. Earlier, I focused on running the Playwright installation command, but I did not check where Playwright was trying to save its browser files. My project was already on the E: drive, but Playwright was using its default browser installation location on the C: drive. This was the main reason I faced the storage problem.

Next time, before installing Playwright or another development tool, I will check the available space on my drives. I will also check the default installation location of the tool instead of assuming that it will automatically use the same drive as my project.

I would also configure the browser installation path before downloading Chromium if I know that my C: drive has limited space. In this project, setting `PLAYWRIGHT_BROWSERS_PATH` helped me keep the browser files on the E: drive. Setting `TEMP` and `TMP` was also useful because installation processes can create temporary files.

Another thing I learned is to read terminal error messages carefully. The `ENOSPC` error clearly indicated a storage problem. Instead of repeatedly running the same command, I should investigate the error first and then choose the correct solution.

I will also remember that environment variables set with `$env:` in PowerShell apply only to the current terminal session. If I open a new terminal, I may need to set them again.

Finally, I will verify the installation before running my project checks. Using the Playwright browser list command and then running `npm.cmd run design-check` helped me confirm that the browser was available and the checks could run successfully. This approach will save time when setting up future projects. 
**Note:** The environment variables `TEMP`, `TMP`, and `PLAYWRIGHT_BROWSERS_PATH` were set only for the current PowerShell session. When I opened a new terminal, I needed to set them again before running Playwright commands.