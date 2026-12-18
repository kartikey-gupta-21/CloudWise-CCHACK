# CloudWise — ABES Cloud Service-Model and Cost Advisor

CloudWise is an individual academic project for **Fundamental Cloud Computing (25VA302)**. It recommends a cloud service model and deployment model, calculates a transparent monthly estimate from a fictional ABES Cloud rate card, and simulates 24 hours of auto-scaling.

## Live URLs

Add these after deployment:

- Deployed application: `https://YOUR-APP.onrender.com`
- Health endpoint: `https://YOUR-APP.onrender.com/health`

## Features

- Explainable IaaS, PaaS, or SaaS recommendation based on application type, control, user count, data sensitivity, and traffic pattern.
- Public-cloud or hybrid-cloud deployment recommendation, with reasons.
- Monthly ABES Cloud estimate in INR, split by the resources used.
- 24-hour workload and auto-scaling simulation. The last two roll-number digits seed a repeatable personal workload pattern.
- Responsive interface, REST-style `/health` and `/api/rate-card` endpoints, and an automated health test.

## Cloud Concepts Demonstrated

| Concept | Where it is demonstrated |
| --- | --- |
| Service models | The advisor recommends IaaS, PaaS, or SaaS. |
| Deployment models | The recommendation selects public or hybrid cloud. |
| Measured service | The cost estimate itemizes compute, memory, storage, database, bandwidth, or seats. |
| Rapid elasticity | The scaling lab changes instance count based on workload and a utilization threshold. |
| Resource pooling | The public-cloud recommendation describes pooled, on-demand capacity. |
| On-demand self-service | Users can change inputs and immediately obtain a recommendation and estimate. |

## Architecture

![CloudWise architecture](docs/architecture.svg)

The browser is the presentation layer. A stateless Node.js server serves the application and exposes health/rate-card endpoints. The decision rules, fictional rate card, and simulation run locally in the client for immediate, transparent results. No personal information or payment data is collected.

## Technology Stack

- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Node.js built-in `http`, `fs`, and `path` modules
- Hosting: Render free web service (recommended) or any approved platform that supports Node.js
- Source control: GitHub public repository

No paid plan, credit/debit card, paid API, or external database is required.

## Run Locally

Prerequisite: Node.js 20 or newer.

```bash
npm start
```

Open `http://localhost:3000`. Confirm the health endpoint at `http://localhost:3000/health`.

Run the automated test:

```bash
npm test
```

## Deploy to Render Free Tier

1. Create a new **public** GitHub repository and push this project.
2. In Render, choose **New → Web Service** and connect the GitHub repository.
3. Use these settings:
   - Runtime: `Node`
   - Build command: leave blank
   - Start command: `npm start`
   - Instance type: `Free`
4. Deploy. Render provides an HTTPS URL.
5. Open `YOUR_URL/health`; it should return JSON with `"status":"ok"`.
6. Replace the two placeholder links in this README before final submission.

Do not enter card details or upgrade to a paid or pay-as-you-go plan.

## Personal Variant

Enter the last two digits of your roll number in the **Elasticity Lab**. CloudWise uses that value as the simulation seed. It changes the repeatable peak-demand pattern while retaining the same stated capacity rules. If the official problem statement specifies a different roll-number formula, update the relevant values in `public/app.js` and document it here.

## Test Cases

| ID | Test | Expected result |
| --- | --- | --- |
| T1 | Open `/health` | HTTP 200 JSON response with `status: ok`. |
| T2 | Choose high control in the assessment | IaaS is recommended with an infrastructure-control explanation. |
| T3 | Choose low control or collaboration software | SaaS is recommended. |
| T4 | Change calculator model from PaaS to IaaS | Line-item breakdown and monthly total update. |
| T5 | Set a roll-number seed and run simulation | 24 hourly bars and scaling metrics render. |
| T6 | Run `npm test` | Health endpoint test passes. |

## 2–3 Minute Demo Flow

1. Introduce the objective: helping users choose a service/deployment model and estimate cost.
2. Complete the needs assessment and explain the recommended service model and reasons.
3. Switch to the Cost Explorer; point out the fictional rate card and transparent itemization.
4. Enter your roll-number suffix in the Elasticity Lab, run the simulation, and explain scale-out at peak demand.
5. Open `/health` in a new tab and show the deployed status response.
6. Briefly show this README, the architecture diagram, and the GitHub commit history.

## Academic Declaration

This project must be submitted only as the individual student’s own work. Declare any AI tools used accurately in the Google Form and be prepared to explain the code, calculations, architecture, and design choices during the viva.
