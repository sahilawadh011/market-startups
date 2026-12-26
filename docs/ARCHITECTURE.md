# Architecture

```mermaid
flowchart LR
  U[Founder / Mentor / Admin] --> F[Next.js frontend]
  R[Survey respondent, no login] --> F
  F -->|REST + JWT| B[Express API]
  B --> D[(PostgreSQL)]
  B -->|server-side key| G[Gemini API]
```

## Roles
| Role | Can do |
|---|---|
| Founder | Manage ideas and surveys, post experiences, send connection requests |
| Mentor | Comment on ideas |
| Admin | Moderate posts and users |
| Respondent | Answer a public survey link without an account |

## API
| Method and path | Purpose |
|---|---|
| POST /auth/register, /auth/login | Accounts |
| POST /ideas, GET /ideas/:id | Idea submission |
| POST /ideas/:id/analyze | AI segments, risks, assumptions |
| POST /ideas/:id/survey | AI-drafted questions, editable by founder |
| GET /s/:slug, POST /s/:slug/responses | Public survey |
| GET /ideas/:id/results | Charts and AI summary |
| GET /founders?city=&industry= | Directory |
| POST /connections | Connection request |
| GET, POST /posts | Experience posts |
| POST /ideas/:id/comments | Mentor comments |

## Rules
- The AI verdict (strong, mixed, weak) is labelled "evidence from your respondents", with the response count. It is not a prediction.
- Under 10 responses, show "not enough evidence" instead of a verdict.
- The Gemini key stays on the backend.
- Public survey endpoint is rate limited; responses are aggregated without personal details.

## Build order
Login, ideas and surveys, AI analysis, directory, experience posts. Real-time chat is a stretch goal.
