export type ProjectItem = {
  name: string;
  category: string;
  status: string;
  summary: string;
  problem: string;
  implementation: string;
  decisions: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  placeholderNote?: string;
};

export const projects: ProjectItem[] = [
  {
    name: "Unified Eligibility Processing",
    category: "Backend architecture",
    status: "Production",
    summary:
      "Production platform work focused on simplifying multi-sponsor eligibility processing through more reusable backend pipeline design.",
    problem:
      "Eligibility workflows often accumulate sponsor-specific branching logic that makes change management and maintenance harder over time.",
    implementation:
      "Contributed metadata and processing-pipeline design that reduced repeated sponsor-specific flow logic and supported a more maintainable backend path.",
    decisions:
      "Presented as a confidentiality-safe production summary that keeps the architecture tradeoff and technical direction while removing internal platform details.",
    technologies: [
      "Kafka",
      "Metadata-driven design",
      "Data pipelines",
      "Schema design",
      "Distributed systems",
    ],
    placeholderNote:
      "Internal work summary only. No public repository or live demo is included.",
  },
  {
    name: "Production Reliability and Incident Response",
    category: "Production reliability",
    status: "Production",
    summary:
      "Production engineering work across ingestion, enrollment, and cross-system workflows with a focus on reliability, debugging, and safe change delivery.",
    problem:
      "High-volume production systems need more than feature delivery; they need careful debugging, safe rollouts, observability, and data-integrity controls.",
    implementation:
      "Investigated client-impacting production issues, fixed message-flow and data-consistency failures, improved rollout safety, and helped verify releases.",
    decisions:
      "Positioned here as professional production work because it demonstrates operational ownership, debugging depth, and risk-aware engineering under live-system constraints.",
    technologies: [
      "Incident response",
      "Observability",
      "Release verification",
      "Root-cause analysis",
      "Data integrity",
    ],
    placeholderNote:
      "This is a confidentiality-safe summary of professional work rather than a standalone public repo.",
  },
  {
    name: "Event-Driven ETL Backend",
    category: "Backend and distributed systems",
    status: "Completed",
    summary:
      "ETL backend for CSV ingestion, validation, Kafka publication, and separate handling of valid and invalid records.",
    problem:
      "Data ingestion systems need to process file uploads reliably while preserving validation outcomes and keeping downstream consumers decoupled.",
    implementation:
      "Implemented CSV upload handling, validation paths, message publication, and split persistence behavior for valid and rejected data paths.",
    decisions:
      "Used event publication to keep downstream processing loosely coupled and made invalid data handling a first-class concern rather than an afterthought.",
    technologies: ["Java", "Kafka", "ETL", "CSV", "Validation", "REST APIs"],
    placeholderNote: "TODO: Add a public repository URL if this project is available for sharing.",
  },
  {
    name: "LMU Race Ops",
    category: "Web application",
    status: "Completed",
    summary:
      "Operations dashboard for motorsport event workflows with realtime-style monitoring, filtering, and session detail views.",
    problem:
      "Race operations need quick visibility into sessions, status changes, and event data without relying on scattered tools.",
    implementation:
      "Built with Vite, React, and TypeScript on the frontend, backed by a Fastify and PostgreSQL API with seeded development data and Docker Compose setup.",
    decisions:
      "Focused on a fast local setup, clean environment-based configuration, and UI patterns that make event state readable at a glance.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Fastify",
      "PostgreSQL",
      "Docker Compose",
    ],
    githubUrl: "https://github.com/azabaga/lmu-race-ops",
  },
];
