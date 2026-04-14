# DemoQA Book Store Playwright Tests

Mini Playwright + TypeScript automation suite for the DemoQA Book Store application.

## What is included

- Playwright test framework with TypeScript
- HTML report support
- 25 automated test cases covering search, navigation, book details, login and UI behavior
- GitHub Actions workflow for CI

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test
```

## View report

```bash
npm run test:report
```

## Notes

The suite targets `https://demoqa.com/books` and uses Playwright's built-in HTML report.
