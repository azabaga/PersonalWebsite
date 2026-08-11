export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  domain: string;
  summary: string;
  technologies: string[];
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Personify Health",
    role: "Medior Software Engineer",
    dates: "2023 - Present",
    domain: "Eligibility, enrollment, biometrics, and rewards data systems",
    summary:
      "Builds and operates backend services and ingestion flows for production systems where correctness, system boundaries, and operational reliability matter.",
    technologies: [
      "Java",
      "Kotlin",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "AWS SNS/SQS",
      "Airflow",
      "New Relic",
      "REST APIs",
    ],
    highlights: [
      "Developed and maintained 2 ETL ingestion systems that support ingestion of files with more than 5 million rows.",
      "Implemented and maintained data messaging of ingested data to 5+ downstream systems by creating 10+ Apache Kafka and SNS/SQS topics.",
      "Built and maintained backend services for 5+ downstream data workflows across Java/Kotlin services and scheduled ingestion pipelines.",
      "Orchestrated ETL Ingestion through Apache Airflow, writing and maintaining more than 40+ DAGs.",
      "Improved upstream and downstream processing times by up to 80% by implementing CDC topics to replace API calls and reading records from the database instead of loading them into memory",
      "Resolved 200+ production incidents with upstream and downstream data processing issues by fixing wrong data, reprocessing files and fixing code bugs to create a long term fix. Regularly presented root-cause analysis, business impact, and remediation plans to managers.",
      "Applied Claude Code and Codex in day-to-day development workflows, using MCP integrations for GitLab code review, New Relic production monitoring and troubleshooting, and implementation of Jira ticket requirements.",
      "Built an AI-powered morning monitoring workflow that reads New Relic data, runs NRQL queries across two applications, and posts a Microsoft Teams summary with key health and status information.",
    ],
  },
];
