---
title: "Fixing npm Commands Blocked by PowerShell"
date: "2026-12-21"
draft: false
---

---
title: "Fixing npm Commands Blocked by PowerShell"
date: "2026-12-21"
draft: false
---

## The problem

While working on my `site-and-outreach` project on December 20, 2026, I encountered an error when running npm commands in the PowerShell terminal. The command `npm test -- projects` failed because PowerShell blocked the `npm.ps1` script due to its execution policy.

At first, I thought there might be a problem with npm installation or my project configuration. However, the error specifically mentioned PowerShell's script execution policy.

## What I tried

My first attempt was to run the test command normally:

```powershell
npm test -- projects
```

I checked the error and realised that PowerShell was trying to execute `npm.ps1`. I did not want to change the system execution policy just to run my project tests.

## The fix

I found that I could use the Windows command file `npm.cmd` instead.

I ran:

```powershell
npm.cmd test -- projects
```

The test runner started successfully and all four tests passed.

## What I learned

The issue was not caused by npm being broken. PowerShell was blocking the npm PowerShell script. Using `npm.cmd` allowed me to run the command without changing the system execution policy.
## Verification

The test command completed successfully with this result:

- Test Files: 1 passed (1)
- Tests: 4 passed (4)

This confirmed that using `npm.cmd` resolved the PowerShell execution issue without changing the execution policy.