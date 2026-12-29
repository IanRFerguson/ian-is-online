import type { Company } from "./types";
import tmcLogo from "../assets/experience/tmc-2.jpg";
import movementLabsLogo from "../assets/experience/ml-2.jpeg";
import stanfordLogo from "../assets/experience/stanford.png";
import noggin from "../assets/experience/noggin.png";

export const experience: Company[] = [
  {
    name: "The Movement Cooperative",
    location: "Washington, D.C.",
    logo: tmcLogo,
    roles: [
      {
        title: "Associate Director of Engineering",
        start: "July 2026",
        highlights: [
          "Drive data engineering roadmap and team strategy to scale high-reliability architecture, increasing overall pipeline uptime and data pipeline throughput across cooperative systems.",
          "Direct cross-functional data initiatives supporting multi-departmental operations, reducing processing overhead and accelerating time-to-insight for member organizations.",
          "Oversaw engineering talent development and team growth, boosting sprint velocity and project throughput across core data and infrastructure initiatives.",
        ],
      },
      {
        title: "Associate Engineering Manager",
        start: "March 2023",
        end: "July 2026",
        highlights: [
          "Architected and deployed production member-facing infrastructure, pioneering automated data cataloging and real-time pipeline observability to maximize data uptime.",
          "Championed Agile delivery across multi-disciplinary teams, driving biweekly sprint execution, quarterly OKR setting, vendor strategy, and structured mentorship for junior engineers.",
          "Maintain legacy software systems, including AWS Terraform project and several high-traffic web applications (Node, Flask, React).",
        ],
      },
      {
        title: "Data Engineer",
        start: "March 2023",
        end: "March 2024",
        highlights: [
          "Spearheaded enterprise warehouse migration from Redshift to BigQuery, refactoring thousands of lines of legacy ETL code into modular, highly reusable pipeline operators.",
          "Drove organizational adoption of modern data stack tools, introducing dbt for scalable data modeling and Docker for standardized, containerized developer environments.",
          "Contributed core integrations to Parsons, an open-source Python library powering critical data infrastructure across the progressive movement.",
        ],
      },
    ],
  },
  {
    name: "Freelance",
    location: "Brooklyn, New York",
    logo: noggin,
    roles: [
      {
        title: "Full-Stack Engineering Consultant",
        start: "September 2024",
        end: "Present",
        highlights: [
          "Delivered end-to-end full-stack apps and cloud data architecture for independent clients—spanning Flask/React web apps, database management, GCP infrastructure and billing alerts in Terraform, and dbt analytics.",
          "Replatformed legacy self-hosted web apps to the cloud with SSO, private registries, and zero-trust secret management.",
          "Decoupled a monolith into standalone microservices for independent deploys, testing, monitoring, and dependency management.",
          "Shipped a real-time identity resolution system (Splink, DuckDB, Kafka) with live feedback loops to produce a 'golden record' of historical donor records.",
        ],
      },
    ],
  },
  {
    name: "Movement Labs",
    location: "Oakland, California",
    logo: movementLabsLogo,
    roles: [
      {
        title: "Software Engineer",
        start: "June 2022",
        end: "March 2023",
        highlights: [
          "Developed and managed all software development operations to accelerate technical work and get productivity tools in the hands of stakeholders across multiple programs.",
          "Built out suite of custom monitoring and efficiency automations including automated Google Sheets reports of SMS campaign results and site reliability alerts delivered via Slack webhooks.",
        ],
      },
    ],
  },
  {
    name: "Stanford Social Neuroscience Lab",
    location: "Palo Alto, California",
    logo: stanfordLogo,
    roles: [
      {
        title: "Lab Manager + Research Engineer",
        start: "June 2020",
        end: "September 2022",
        highlights: [
          "Managed day-to-day operations in the lab, including hiring and financial functions.",
          "Principal in-house engineer tasked with developing software systems to enable scalable research programs, as well as daily tasks in the lab.",
        ],
      },
    ],
  },
];
