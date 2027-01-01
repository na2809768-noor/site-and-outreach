---
title: "Fixing Playwright Chromium Installation Error Caused by Low Disk Space"
date: "2026-12-20"
draft: true
---

## The problem
Playwright Chromium installation failed because the C: drive had insufficient space.

## What I tried
Repeated installation and investigated Playwright browser and temporary file locations.

## What worked and why
Moved browser and temporary installation files to the E: drive using environment variables.

## What I would do differently
Check available disk space and installation paths before installing development tools.
