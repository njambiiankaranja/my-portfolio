// All the words and links on the site live in this one file.
// To add a project or certificate, add one entry to the lists below.

export const profile = {
  name: "Ian Karanja",
  title: "Cloud & Automation Engineer",
  email: "njambiiankaranja@gmail.com",
  // Opens a Gmail compose window (works even when no mail app is set up).
  emailLink: "https://mail.google.com/mail/?view=cm&fs=1&to=njambiiankaranja@gmail.com",
  location: "Nairobi, Kenya",
  github: "https://github.com/njambiiankaranja",
  linkedin: "https://www.linkedin.com/in/ian-karanja-490012365/",
  upwork: "https://www.upwork.com/freelancers/~013b2e42e3703156d8",
  cv: "/Ian-Karanja-CV.pdf",
};

export const site = {
  // Change to true once this site is really served from AWS (S3 + CloudFront).
  // It switches on the AWS wording in the footer and the "This portfolio" project card.
  hostedOnAws: true,
};

const gh = (repo) => `https://github.com/njambiiankaranja/${repo}`;

export const projects = [
  {
    title: "Network segmentation: public, private and isolated tiers",
    summary: "A three-tier network where each server is reachable only from where it should be, tested with real connection attempts.",
    flow: ["Internet", "Public tier", "Private app tier", "Isolated data tier"],
    points: [
      "Three tiers across two availability zones. Only the web tier has a route to the internet, and the data tier has no route out at all.",
      "Route tables, security groups chained by reference, a network ACL on the data subnets and an S3 gateway endpoint, with shell access through Session Manager and no SSH port.",
      "Tested with a table of real connection attempts. VPC Flow Logs recorded the blocked ones as REJECT.",
    ],
    tags: ["Terraform", "VPC", "Security groups", "Network ACL", "Flow Logs", "Session Manager"],
    repo: gh("aws-network-segmentation"),
  },
  {
    title: "Monitoring lab: alarms, dashboard and incident drills",
    summary: "A web server with full monitoring, broken on purpose to measure how fast the problem is noticed.",
    flow: ["Web server", "CloudWatch", "Alarms", "SNS email"],
    points: [
      "Seven alarms (CPU, memory, disk, status check, page down, 5xx and 4xx errors), a Route 53 health check from outside AWS and one CloudWatch dashboard, all in Terraform.",
      "Stopping the web server was detected in 3 minutes 55 seconds. The README records the measured times, a runbook and the false alarms I found.",
      "Shell access through Session Manager only, with no SSH port open.",
    ],
    tags: ["Terraform", "CloudWatch", "SNS", "Route 53", "Session Manager"],
    repo: gh("aws-monitoring-lab"),
  },
  {
    title: "Containerised website on ECS Fargate",
    summary: "A Docker image run as two containers behind a load balancer, defined in Terraform.",
    flow: ["Docker image", "ECR", "ECS Fargate", "Load balancer"],
    points: [
      "An Nginx image stored in ECR with immutable tags and a scan on every push. ECS Fargate keeps two copies running in two availability zones and replaces any that fail.",
      "A load balancer is the only public entry point and sends traffic only to healthy containers.",
      "CloudWatch logs and alarms (unhealthy tasks, high CPU) email through SNS, and a GitHub Actions check runs terraform fmt and validate on every pull request.",
    ],
    tags: ["Terraform", "Docker", "ECS Fargate", "ECR", "Load balancer", "CloudWatch"],
    repo: gh("terraform-ecs-fargate-website"),
  },
  {
    title: "Serverless contact form API",
    summary: "A form backend that validates each submission, stores it and emails me, with no servers to run.",
    flow: ["Website form", "API Gateway", "Lambda", "DynamoDB + SNS"],
    points: [
      "API Gateway rate-limits requests (5 per second, bursts of 10) and passes them to a Python Lambda function that rejects invalid input.",
      "Valid submissions are saved to DynamoDB, which deletes them after 90 days, and emailed to me through SNS.",
      "The function's IAM role can write to one table and publish to one topic, nothing else. A CloudWatch alarm emails me if the function fails.",
    ],
    tags: ["Terraform", "API Gateway", "Lambda", "DynamoDB", "SNS", "IAM"],
    repo: gh("terraform-contact-api"),
  },
  {
    title: "Private media hosting behind CloudFront",
    summary: "Files stay in a private bucket and reach visitors only through a CDN.",
    flow: ["Visitor", "WAF", "CloudFront", "Private S3 bucket"],
    points: [
      "Private S3 bucket with public access blocked. Only CloudFront can read it, through Origin Access Control.",
      "HTTPS is enforced, and a WAF rule blocks any IP address that sends more than 1,000 requests in five minutes.",
      "Everything is provisioned with Terraform.",
    ],
    tags: ["Terraform", "S3", "CloudFront", "WAF", "Origin Access Control"],
    repo: gh("terraform-static-media-project"),
  },
  {
    // Shown only when site.hostedOnAws is true.
    title: "This portfolio, run on AWS",
    summary: "The site you are reading, served from AWS and deployed by a pipeline.",
    flow: ["Visitor", "CloudFront", "Private S3 bucket"],
    points: [
      "Static site in a private S3 bucket behind CloudFront with HTTPS.",
      "The contact form and visitor counter run on API Gateway, Lambda, DynamoDB and SES.",
      "Infrastructure in Terraform. GitHub Actions deploys with a short-lived login, so no AWS keys are stored.",
    ],
    tags: ["Terraform", "S3", "CloudFront", "Lambda", "DynamoDB", "SES"],
    repo: gh("my-portfolio"),
    visible: "awsOnly",
  },
  {
    // Turn on when the Wachno site is running on AWS: set visible to true and fill in the service used.
    title: "Wachno Engineering website",
    summary: "A Next.js and TypeScript website.",
    flow: [],
    points: ["Replace this with what you deployed on AWS for Wachno."],
    tags: ["Next.js", "TypeScript"],
    repo: gh("wachno-engineering"),
    live: "https://wachno-engineering-ecru.vercel.app",
    visible: false,
  },
];

export const skills = [
  {
    group: "Cloud and infrastructure as code",
    items: ["AWS: S3, EC2, IAM, VPC, Lambda, DynamoDB", "AWS: ECS Fargate, CloudWatch, API Gateway, SNS, Route 53", "Terraform (HCL)", "Infrastructure as code", "GitHub Actions (CI/CD)", "State management"],
  },
  {
    group: "Tools and systems",
    items: ["Linux administration (Ubuntu)", "Terminal operations", "Git", "Docker", "Microsoft Office Suite"],
  },
  {
    group: "IT support and networks",
    items: ["Hardware and software troubleshooting", "Network fundamentals", "System configuration", "Software installation and package management"],
  },
];

export const services = [
  {
    title: "Network and VPC design",
    text: "Custom VPCs with public, private and isolated tiers, route tables and chained security groups, so each resource is reachable only where it should be, with connection tests to prove it.",
    proof: [
      { repo: gh("aws-network-segmentation"), label: "Tiered network with connection tests" },
      { repo: gh("aws-vpc-iac"), label: "VPC defined in Terraform" },
    ],
  },
  {
    title: "Hosting on AWS",
    text: "Static sites on S3 and CloudFront with HTTPS, containers on ECS Fargate behind a load balancer, or a web app on an EC2 server running Nginx.",
    proof: [
      { repo: gh("terraform-ecs-fargate-website"), label: "ECS Fargate behind a load balancer" },
      { repo: gh("my-portfolio"), label: "This site, on S3 and CloudFront" },
    ],
  },
  {
    title: "Infrastructure as code",
    text: "Terraform setups with remote state, so an environment can be rebuilt or removed with one command.",
    proof: [
      { repo: gh("terraform-saa-project"), label: "Multi-tier setup with remote state" },
      { repo: gh("aws-network-segmentation"), label: "Network with remote state" },
    ],
  },
  {
    title: "CI/CD pipelines",
    text: "GitHub Actions workflows that check and deploy your code on every push, with no manual uploads.",
    proof: [
      { repo: gh("my-portfolio"), label: "Deploys automatically on push, no stored AWS keys" },
      { repo: gh("aws-tier-observability"), label: "Pipeline for a multi-tier setup" },
    ],
  },
  {
    title: "Serverless backends",
    text: "Lambda, API Gateway, DynamoDB and SQS for contact forms, small APIs and queued jobs, billed only when used.",
    proof: [
      { repo: gh("terraform-contact-api"), label: "Contact form API, checked on every pull request" },
      { repo: gh("terraform-event-driven-project"), label: "S3, SQS, Lambda and DynamoDB" },
    ],
  },
  {
    title: "Monitoring and support",
    text: "CloudWatch alarms and dashboards, outside-in health checks, SNS and budget alerts, with a written runbook and measured detection times, plus first-line troubleshooting when something stops working.",
    proof: [
      { repo: gh("aws-alarm-states-lab"), label: "Alarm states, measured and recorded" },
      { repo: gh("aws-monitoring-lab"), label: "Dashboard, health check and incident drills" },
    ],
  },
];

export const credentials = [
  {
    title: "AWS Cloud Support Associate",
    detail: "Specialization on Coursera, April 2026",
    url: "https://www.coursera.org/account/accomplishments/specialization/certificate/TWO7TPMPC0ZP",
  },
  {
    title: "AWS Serverless Demonstrated",
    detail: "Training badge from AWS, October 2026",
    url: "https://www.credly.com/badges/bdb24ba7-feca-43b2-8132-692811a7e528/linked_in_profile",
  },
  {
    title: "AWS Cloud Quest: Cloud Practitioner",
    detail: "Training badge from AWS, October 2026",
    url: "https://www.credly.com/badges/21e03bb7-c435-4ebe-92bc-5c285aaafb51/linked_in_profile",
  },
  {
    title: "AWS Knowledge: Cloud Essentials",
    detail: "Training badge from AWS, August 2026",
    url: "https://www.credly.com/badges/12e1960c-720c-46e5-a10d-88417ae961d9/linked_in_profile",
  },
  {
    title: "Infrastructure as Code with Terraform",
    detail: "Course certificate on LinkedIn Learning",
    url: "https://www.linkedin.com/learning/certificates/447de2cda3c7292a148d82cd54154526e540bbaeede98b47f0eb3e47872c298a",
  },
];

export const experience = {
  role: "IT Attaché",
  org: "The National Treasury & Economic Planning, State Department for Economic Planning",
  place: "Nairobi, Kenya",
  dates: "May to August 2025",
  points: [
    "Gave first-line technical support to staff.",
    "Installed, configured and tested software applications, with user validation.",
    "Helped troubleshoot printers, photocopiers and network connectivity issues.",
    "Performed routine maintenance of computer systems and peripherals.",
    "Managed data backup procedures with strict file organization and data integrity.",
  ],
};

export const education = {
  degree: "Bachelor of Business Information Technology",
  school: "Mount Kenya University, Nairobi",
  dates: "2022 to 2026",
};
