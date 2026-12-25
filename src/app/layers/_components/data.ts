import { workExperience } from "@/config/data";

export type EraKind = "sql" | "worksheet" | "console" | "k9s";
export type K9sView = "secrets" | "pods" | "deploy" | "svc";

export type Layer = {
  op: string;
  arg: string;
  /** Stencil label painted on the container. */
  code: string;
  /** Human "size" shown in docker history. */
  size: string;
  /** Drives the container's height in the stack. */
  months: number;
  color: string;
  digest: string;
  title: string;
  period: string;
  era: EraKind;
  view?: K9sView;
};

const [containers, databases, iqvia, wipro] = workExperience;

export const TOPMATE_URL = "https://topmate.io/kartikeytripathi";

export const LAYERS: Layer[] = [
  {
    op: "FROM",
    arg: "wipro/sqlserver:2019 AS base",
    code: "WIPRO · SQL",
    size: "28 mo",
    months: 28,
    color: "#B5452B",
    digest: "19a7c2",
    title: wipro.position,
    period: wipro.period,
    era: "sql",
  },
  {
    op: "RUN",
    arg: "iqvia-pipelines --snowflake --etl",
    code: "IQVIA · ETL",
    size: "31 mo",
    months: 31,
    color: "#1F5F8B",
    digest: "21b3e8",
    title: iqvia.position,
    period: iqvia.period,
    era: "worksheet",
  },
  {
    op: "RUN",
    arg: "aws-support --rds --aurora --dms",
    code: "AWS · RDS",
    size: "20 mo",
    months: 20,
    color: "#2F7D6D",
    digest: "24f0d1",
    title: databases.position,
    period: databases.period,
    era: "console",
  },
  {
    op: "COPY",
    arg: "./certs /etc/ssl/kartikey/",
    code: "CERTS",
    size: "6 files",
    months: 8,
    color: "#6B5B95",
    digest: "c3a9f4",
    title: "Certifications",
    period: "2022 – 2026",
    era: "k9s",
    view: "secrets",
  },
  {
    op: "RUN",
    arg: "aws-containers --eks --ecs --ecr",
    code: "AWS · EKS",
    size: "live",
    months: 12,
    color: "#D98E04",
    digest: "26e2b7",
    title: containers.position,
    period: containers.period,
    era: "k9s",
    view: "pods",
  },
  {
    op: "ADD",
    arg: "kubeforge/ quizlens/ blog/ /srv/",
    code: "PROJECTS",
    size: "4 apps",
    months: 10,
    color: "#4E6E3A",
    digest: "a0d5c9",
    title: "Things I ship",
    period: "KubeForge · QuizLens · Blog · Diagrams",
    era: "k9s",
    view: "deploy",
  },
  {
    op: "ENTRYPOINT",
    arg: '["topmate", "--book", "1:1"]',
    code: "CONTACT",
    size: "0 B",
    months: 6,
    color: "#7A7A7A",
    digest: "ffe001",
    title: "Run me",
    period: "1:1 sessions · LinkedIn · GitHub",
    era: "k9s",
    view: "svc",
  },
];

/** Index of the layer the page opens on: the current role. */
export const DEFAULT_LAYER = 4;
