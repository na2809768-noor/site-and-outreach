---
title: "Fixing npm Commands Blocked by PowerShell"
date: "2026-12-21"
draft: false
---

## The problem

While working on my `site-and-outreach` project on December 20, 2026, I encountered an error when running npm commands in the PowerShell terminal. The command `npm test -- projects` failed because PowerShell blocked the `npm.ps1` script due to its execution policy.

At first, I thought there might be a problem with npm installation or my project configuration. However, the error specifically mentioned PowerShell's script execution policy. This helped me understand that the problem was related to how PowerShell was trying to run the npm command, rather than a problem with the project itself.

I needed to run my project tests without making unnecessary changes to my computer's security settings.

## What I tried

My first attempt was to run the test command normally:

```powershell
npm test -- projects
```

I checked the error and realised that PowerShell was trying to execute `npm.ps1`. The terminal blocked this script because of the current execution policy.

I considered whether changing the PowerShell execution policy would solve the problem. However, I did not want to change a security setting just to run one project command. I needed a simpler solution that would let me continue working without changing the system configuration.

The important detail was that Windows also provides a command file for npm. This meant I could try running npm through a different command file instead of using the blocked PowerShell script.

## The fix

I found that I could use the Windows command file `npm.cmd` instead.

I ran:

```powershell
npm.cmd test -- projects
```

The test runner started successfully and all four tests passed. This was the result I wanted because I could continue testing my project without changing the PowerShell execution policy.

The difference was that `npm.cmd` used the Windows command file instead of asking PowerShell to execute `npm.ps1`. This avoided the specific script-blocking problem I had encountered.

## What I learned

The issue was not caused by npm being broken. PowerShell was blocking the npm PowerShell script. Using `npm.cmd` allowed me to run the command without changing the system execution policy.

This experience also taught me not to assume that every terminal error means a package is installed incorrectly. Reading the complete error message helped me identify the actual cause and choose a smaller solution.

## Verification

The test command completed successfully with this result:

```text
Test Files  1 passed (1)
Tests       4 passed (4)
```

This confirmed that using `npm.cmd` resolved the PowerShell execution issue without changing the execution policy.

If I encounter the same problem in another project, I will try the `.cmd` version of the npm command before considering changes to PowerShell settings.

The npm.cmd workaround avoids changing PowerShell's execution policy because it runs the Windows command shim directly.


I verified the workaround by running the project commands through npm.cmd.
