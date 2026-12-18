# CloudWise — ABES Cloud Service-Model and Cost Advisor

CloudWise is an individual academic project for **Fundamental Cloud Computing (25VA302)**. It recommends a cloud service model and deployment model, calculates a transparent monthly estimate from a fictional ABES Cloud rate card, and simulates 24 hours of auto-scaling.

## Live URLs

Add these after deployment:

- Deployed application: `https://cloudwise-cchack.onrender.com`
- Health endpoint: `https://cloudwise-cchack.onrender.com/health`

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

![CloudWise architecture]
<img width="1200" height="590" alt="image" src="https://github.com/user-attachments/assets/5f2ad6ef-8158-450c-9ae8-db1ad9e035e3" />


The browser is the presentation layer. A stateless Node.js server serves the application and exposes health/rate-card endpoints. The decision rules, fictional rate card, and simulation run locally in the client for immediate, transparent results. No personal information or payment data is collected.

## Technology Stack

- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Node.js built-in `http`, `fs`, and `path` modules
- Hosting: Render free web service (recommended) or any approved platform that supports Node.js
- Source control: GitHub public repository


