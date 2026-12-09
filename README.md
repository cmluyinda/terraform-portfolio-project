# Cloud & DevOps Engineering Portfolio

Welcome to my Cloud and DevOps Engineering portfolio.

I'm Charles Mukasa Luyinda, an aspiring Cloud and DevOps Engineer building practical skills through hands-on projects and continuous learning.

## Technical Skills

- **Cloud:** Amazon Web Services (AWS)
- **Infrastructure as Code:** Terraform, AWS CloudFormation
- **Operating Systems:** Linux
- **DevOps Tools:** Git, GitHub, AWS CLI
- **Web Technologies:** HTML, CSS, JavaScript, React, Next.js

## Background

I have a background in website design and Joomla CMS administration. I'm expanding my technical experience into cloud computing, infrastructure automation and DevOps engineering.

## Current Learning Focus

- AWS Cloud Infrastructure
- Terraform and Infrastructure as Code
- Linux Administration
- DevOps Practices

---

## AWS Portfolio Website Architecture

I developed this portfolio website using Next.js and deployed it on Amazon Web Services (AWS) using Terraform.

The application is built as a static website, with Next.js generating HTML, CSS, JavaScript and other assets into an `out/` directory.

The generated files are stored in a private Amazon S3 bucket. Amazon CloudFront acts as the Content Delivery Network (CDN), distributing website content to visitors through its global edge network.

To secure access, I configured CloudFront Origin Access Control (OAC), allowing CloudFront to retrieve content from the private S3 bucket without exposing the bucket directly to the public.

### AWS Services Used

- **Amazon S3:** Private storage for static website files.
- **Amazon CloudFront:** Global content delivery, caching and HTTPS access.
- **CloudFront Origin Access Control (OAC):** Secure access between CloudFront and S3.
- **AWS IAM service principal:** Grants CloudFront permission to retrieve objects through the S3 bucket policy.
- **Terraform:** Infrastructure as Code (IaC) for provisioning and managing AWS resources.

### Security and Performance

- S3 Block Public Access enabled.
- S3 bucket ownership enforced.
- Server-side encryption enabled using AES-256.
- S3 bucket versioning enabled.
- CloudFront configured to redirect HTTP requests to HTTPS.
- CloudFront caching and compression enabled.
- TLS 1.2 or later enforced.

## AWS Portfolio Website Deployment

The portfolio website is deployed on AWS using Terraform and the AWS CLI.

## Repository Structure

The repository is organized into two main areas: the Next.js portfolio application and the Terraform infrastructure configuration.

```text
terraform-portfolio-project/
│
├── components/
│   └── Navbar.js
│
├── pages/
│   ├── _app.js
│   ├── index.js
│   ├── about.js
│   ├── aws-projects.js
│   ├── skills.js
│   └── terraform-projects.js
│
├── public/
│   └── favicon.ico
│
├── styles/
│   ├── Home.module.css
│   └── global.css
│
├── my-portfolio/
│   ├── providers.tf
│   ├── main.tf
│   ├── cloudfront.tf
│   ├── outputs.tf
│   └── .terraform.lock.hcl
│
├── next.config.js
├── package.json
├── package-lock.json
├── .nvmrc
├── .gitignore
└── README.md
```
## Testing and Validation

The infrastructure configuration and deployed website were tested to verify successful deployment and accessibility.

### Terraform Validation

- `terraform fmt` – Used to format Terraform configuration files.
- `terraform validate` – Confirmed that the Terraform configuration was valid.
- `terraform plan` – Reviewed the proposed infrastructure changes before deployment.
- `terraform apply` – Successfully provisioned the AWS infrastructure.

### Website Accessibility Tests

The deployed CloudFront website was tested using `curl` to verify HTTP response status codes.

| Website Route | HTTP Status | Result |
|---|---:|---|
| `/` | 200 | Passed |
| `/about` | 200 | Passed |
| `/skills` | 200 | Passed |
| `/aws-projects` | 200 | Passed |
| `/terraform-projects` | 200 | Passed |

All five tested routes returned HTTP 200, confirming that the website was accessible through CloudFront and that clean URL routing was functioning correctly.

### Deployment Endpoint

https://d22adt8r4li6h6.cloudfront.net

### Directory Descriptions

- **components/** – Contains reusable React components used throughout the website.
- **pages/** – Contains the Next.js page routes.
- **public/** – Stores static assets served by the website.
- **styles/** – Contains global and page-specific CSS styles.
- **my-portfolio/** – Contains Terraform configurations for provisioning and managing AWS infrastructure.
- **next.config.js** – Configures Next.js static export.
- **package.json** – Defines application dependencies and build scripts.
- **.gitignore** – Prevents generated files, local dependencies, secrets and Terraform state from being committed.

**Note:** Terraform state files and the local `.terraform/` working directory are intentionally excluded from version control.

### 1. Infrastructure Provisioning

Terraform is used to provision and manage the AWS infrastructure.

Navigate to the Terraform directory:

```bash
cd my-portfolio
```

Initialize Terraform:

```bash
terraform init
```

Format and validate the configuration:

```bash
terraform fmt
terraform validate
```

Preview the infrastructure changes:

```bash
terraform plan
```

Deploy the infrastructure:

```bash
terraform apply
```

Review the execution plan and approve the deployment when ready.

### 2. Build the Website

From the project root, generate the static website files:

```bash
npm install
npm run build
```

Next.js generates the deployable website in the `out/` directory.

### 3. Upload Website Files to Amazon S3

Synchronize the generated website files with the S3 bucket:

```bash
aws s3 sync out/ s3://charles-mukasa-cloud-portfolio-2026 \
  --delete \
  --region eu-north-1
```

The `--delete` option removes objects from the destination bucket that are no longer present in the local build directory. Use it carefully.

### 4. Access the Website

The deployed website is accessible through the Amazon CloudFront distribution:

https://d22adt8r4li6h6.cloudfront.net

CloudFront provides HTTPS access and delivers cached website content to visitors.
