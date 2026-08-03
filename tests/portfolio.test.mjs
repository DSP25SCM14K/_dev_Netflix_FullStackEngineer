import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const styles = await readFile(
  new URL("../app/globals.css", import.meta.url),
  "utf8",
);
const config = await readFile(
  new URL("../next.config.ts", import.meta.url),
  "utf8",
);
const workflow = await readFile(
  new URL("../.github/workflows/deploy.yml", import.meta.url),
  "utf8",
);

const experienceBullets = [
  "Architected full stack user onboarding and access management platform (React, TypeScript, C#, ASP.NET Core, Node.js) for 100K+ users across 50+ apps, cutting onboarding time 65% by automating user lifecycle management.",
  "Designed production GraphQL schemas around business capabilities with DataLoader batching, N+1 elimination, and persisted queries, cutting p95 API latency 35% across GraphQL and REST services.",
  "Implemented AuthN/AuthZ protocols (OAuth 2.0, JWT) with RBAC authorization, fine-grained ACLs, and field-level GraphQL access control with tenant isolation, cutting access provisioning effort 60%.",
  "Built complex React interfaces with reusable component design, Redux state management, and performance optimization, lifting admin task completion 40% through strong UI/UX craft.",
  "Cut MTTR 30% for high-scale, low-latency production services by leading on-call incident reviews and adding OpenTelemetry tracing, structured logs, and Grafana dashboards.",
  "Developed resilient C#, .NET, and Java microservices with RESTful APIs for user profile and content access serving 250K+ users, sustaining 99.9% availability through disciplined OO design.",
  "Shipped complex React and TypeScript interfaces using modern frontend architecture (component design, state management, performance optimization), boosting student engagement 40%.",
  "Delivered OAuth 2.0 and JWT authentication with role-based authorization and ACLs for multi-tenant access control, securing data for thousands of learners and educators.",
  "Launched 12 features end to end with design, product, and engineering partners by translating business requirements into technical designs, data models, and API contracts.",
  "Raised release velocity 3x by building CI/CD automation (GitHub Actions, Jest) and observability dashboards, rotating on-call and driving incident reviews to root cause.",
  "Architected Java and C# microservices and RESTful APIs for an enterprise user and access management platform serving 100K+ users across 20+ applications, improving API response time 40% at 99.99% uptime.",
  "Built IAM capabilities spanning user lifecycle management, RBAC authorization, ACLs, and SSO with OAuth 2.0 and JWT, cutting manual access provisioning 60% across business units.",
  "Applied distributed systems concepts (multithreading, parallelism, async/await worker queues, Kafka event streaming) to process access and audit events at scale, holding p99 latency low under peak load.",
  "Developed React and TypeScript admin dashboards for access review workflows with strong UI/UX craft, reducing manual review effort 50% for security teams.",
  "Reduced repeat incidents 45% by establishing observability practices (Grafana, Splunk), rotating on-call, and leading incident reviews that drove root cause fixes.",
];

const projectSources = [
  "https://github.com/devthedevil/EXPOS",
  "https://github.com/devthedevil/Character-Device-Driver",
  "https://github.com/devthedevil/LangChain-Chat-with-Search",
  "https://github.com/devthedevil/Hardware-lab",
  "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
  "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
  "https://github.com/devthedevil/tradesentinel",
  "https://github.com/devthedevil/AskMyStore",
  "https://github.com/devthedevil/Pitch_Perfect",
  "https://github.com/devthedevil/Strangers",
  "https://github.com/devthedevil/hireloop",
  "https://github.com/devthedevil/openAI-Agent-SDK",
  "https://github.com/devthedevil/TicTacToe-Game",
  "https://github.com/devthedevil/MCP",
  "https://github.com/devthedevil/Kubernetes-K8",
  "https://github.com/devthedevil/oxide-hv",
];

const demos = [
  "https://tradesentinel.vercel.app/",
  "https://ask-my-store.vercel.app/",
  "https://strangers-react.vercel.app/",
  "https://oxide-hv.vercel.app/",
];

test("preserves every resume experience bullet verbatim", () => {
  assert.equal(experienceBullets.length, 15);
  for (const bullet of experienceBullets) assert.ok(page.includes(bullet), bullet);
});

test("includes all unique project source links and only supplied demos", () => {
  assert.equal(projectSources.length, 16);
  for (const source of projectSources) assert.ok(page.includes(source), source);
  for (const demo of demos) assert.ok(page.includes(demo), demo);
  assert.equal((page.match(/demo: "https:\/\//g) ?? []).length, 4);
  assert.equal((page.match(/Technical Demo/g) ?? []).length, 1);
});

test("includes profile, publication, notebook, and certificate links", () => {
  const links = [
    "https://github.com/devthedevil",
    "https://leetcode.com/u/dev_kumar_dklv/",
    "https://ieeexplore.ieee.org/document/10094480",
    "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view",
  ];
  for (const link of links) assert.ok(page.includes(link), link);
});

test("honors portfolio content constraints", () => {
  assert.doesNotMatch(page, /linkedin/i);
  assert.doesNotMatch(page, /<footer/i);
  assert.match(page, /One experience\./);
  assert.match(page, /The handoff is/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("is configured as a GitHub Pages static export", () => {
  assert.match(config, /output: "export"/);
  assert.match(config, /_dev_Netflix_FullStackEngineer/);
  assert.match(config, /trailingSlash: true/);
  assert.match(workflow, /actions\/deploy-pages/);
});
