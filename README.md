# Safe Job Copilot

![Safe Job Copilot hero](docs/brand/repo-hero.svg)

![Safe Job Copilot proof console](docs/brand/proof-console.svg)

![Status](https://img.shields.io/badge/status-local%20prototype-2A3B55)
![Proof](https://img.shields.io/badge/proof-screenshot%20verified-0E7C66)
![Workflow](https://img.shields.io/badge/workflow-human%20reviewed-B7791F)

Safe Job Copilot is a local web tool for reviewing a job post against real profile evidence and turning that review into a manual application pack.

![Safe Job Copilot local QA screenshot](docs/screenshots/safe-job-copilot-local-qa.png)

## Product Snapshot

| Signal | Detail |
| --- | --- |
| User | Job seeker or AI-work freelancer |
| Job | Match real evidence to a job post |
| Output | Fit score, evidence table, CV bullets, cover note, and checklist |
| Current state | Static local prototype with README and QA screenshot |

## What It Does

- Compares profile evidence with a job post.
- Highlights matched and missing skills.
- Builds evidence-backed application wording.
- Generates CV bullet ideas and a cover note.
- Keeps the final application process manual and human-reviewed.

## Why This Exists

Strong applications should be specific, truthful, and evidence-backed. This prototype helps turn real work history and portfolio proof into clearer application material.

## Local Artifact

- App shell: `index.html`
- Client logic: `app.js`
- Styling: `styles.css`
- Package: `package.json`
- QA screenshot: `docs/screenshots/safe-job-copilot-local-qa.png`

## Run Locally

```bash
npm install
npm run start
```

Then open the local server URL shown by the command.

## Portfolio Proof

This project demonstrates practical AI automation with human approval gates, evidence mapping, truthful profile positioning, and job-workflow UX.

## Build Queue

- Add example input/output screenshots.
- Add a short section showing the evidence-table workflow.
- Add a public demo link after deployment is confirmed.
