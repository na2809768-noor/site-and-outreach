---
title: "Fixing npm Commands Blocked by PowerShell"
date: "2026-12-21"
draft: false
---

## The problem
- PowerShell blocked npm.ps1 because of its execution policy.
- The npm test command could not run normally.

## What I tried
- Ran npm test -- projects.
- Checked why PowerShell blocked the command.
- Avoided changing the system execution policy.

## The fix
- Use npm.cmd instead of npm.
- Run the test command again.
- Confirm that all four tests pass.

## What I learned
- Windows provides npm.cmd as an alternative.
