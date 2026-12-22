# Ian's Portfolio

My cloud portfolio, a React + Vite site. It can run on Vercel, and the `terraform/` folder runs it on AWS (S3, CloudFront, Lambda) with Terraform.

**Live site:** https://d605v5szaqden.cloudfront.net.

All the site text lives in `web/src/data.js`. To run it locally: `cd web && npm install && npm run dev`.

## Architecture

```
Visitor -> CloudFront (HTTPS) -> private S3 bucket (Origin Access Control)
Browser -> API Gateway (HTTP API) -> Lambda -> DynamoDB   (visitor counter, rate limit)
                                   -> Lambda -> SES       (contact form email)
GitHub Actions --OIDC--> IAM role --> S3 sync + CloudFront invalidation
```

| Part | Folder |
|---|---|
| Website (React + Vite) | `web/` |
| Lambda functions (Python) | `lambda/` |
| Infrastructure as code | `terraform/` |
| One-time state bucket | `bootstrap/` |
| CI/CD | `.github/workflows/` |

## Pipelines

Two GitHub Actions workflows live in `.github/workflows/`:

| Workflow | Runs when | What it does |
|---|---|---|
| `deploy.yml` | A push to `main` changes `web/` or the workflow file, or it is started by hand | Builds the site, signs in to AWS with the short-lived OIDC token, uploads the hashed assets with a one-year cache and the rest with a five-minute cache, then clears the CloudFront cache |
| `terraform-check.yml` | A pull request changes `terraform/` or `lambda/` | Runs `terraform fmt -check`, `terraform init -backend=false` and `terraform validate` |

The workflows only check the Terraform. They do not apply it.

## Where the Services section links

The "What I can do for you" cards on the site each link to repositories that show the work, for example the network, ECS, serverless and monitoring projects. The links are defined with each service in `web/src/data.js`.

## Security choices
- The S3 bucket is fully private; only this CloudFront distribution can read it.
- GitHub deploys with a short-lived OIDC token, so no AWS keys live in GitHub. Only the `main` branch of this repo can assume the role.
- Each Lambda has its own least-privilege IAM role.
- Contact form: honeypot field, gateway throttling, and an hourly cap kept in DynamoDB.
- Alarm emails me if the contact function errors.

## Deploy it yourself
See `DEPLOY.md`.
