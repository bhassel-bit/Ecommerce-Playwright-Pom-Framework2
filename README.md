# Day 31 — Jenkins CI/CD for Playwright POM

Author: Brook Hassel

This folder contains a standalone copy of the Day 30 JavaScript POM framework plus the Day 31 Jenkins configuration and scripts. The Jenkins job pulls the published project from GitHub (commit ab2d0aa).

## Project structure
- pages/: seven reusable page classes
- tests/: six test specifications, including five login cases
- utils/: data-driven login JSON and environment-based credential validation
- .github/workflows/: manual GitHub Actions workflow
- config.xml: parameterized Jenkins freestyle job definition
- Configure-Jenkins.ps1: local job setup using an administrator API token
- Run-Regression.ps1: binds Jenkins secret-text credentials and triggers regression
- playwright.config.js: four browser projects

## Local execution
Install dependencies with npm ci and browsers with npx playwright install chromium firefox webkit msedge.
Set TEST_EMAIL and TEST_PASSWORD privately in the shell. Run npm run regression, npm run sanity, or npm run datadriven. Do not commit credentials or generated reports.

## Jenkins execution
Start the locally installed Jenkins server on http://localhost:8080. Use Configure-Jenkins.ps1 for initial job setup only. The configured job is Cloudberry-Playwright-Day31. It uses the Git plugin, main branch and a SUITE choice parameter (smoke, regression, sanity, datadriven).
Use Jenkins Credentials Binding with secret text IDs TEST_EMAIL and TEST_PASSWORD; Run-Regression.ps1 prompts locally for the administrator username and API token and triggers regression. Do not store the token in the project.

## Verified build results (December 10, 2026)
- Build #1: SUCCESS, 8/8 smoke tests, 20.3 seconds test runtime.
- Build #2: SUCCESS, 40/40 regression tests, zero failures or flaky tests.
- Build #2 completed at 4:19:54 PM CST; total build duration 95.999 seconds.
- Chromium, Firefox, Edge, WebKit: 10/10 each.
- Repository: https://github.com/bhassel-bit/Ecommerce-Playwright-Pom-Framework
- Local evidence: http://localhost:8080/job/Cloudberry-Playwright-Day31/2/console
- See JENKINS-RESULTS.txt for the verified result summary.

Git metadata, installed dependencies, browser reports, credentials and Jenkins home files are intentionally not included. This folder is local only; no new GitHub push or CloudBerry submission was made.
