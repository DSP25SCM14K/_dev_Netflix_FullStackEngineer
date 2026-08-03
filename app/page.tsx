"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

const repositoryName = "_dev_Netflix_FullStackEngineer";
const assetBase =
  process.env.NODE_ENV === "production" ? `/${repositoryName}` : "";

type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  accent: string;
  bullets: string[];
};

type Project = {
  title: string;
  type: string;
  description: string;
  stack: string[];
  source: string;
  demo?: string;
  featured?: boolean;
};

const experiences: Experience[] = [
  {
    company: "Sprouts AI",
    role: "Software Engineer · Full Stack / User & Access Management",
    place: "Chicago, IL",
    period: "Mar 2025 — Present",
    accent: "violet",
    bullets: [
      "Architected full stack user onboarding and access management platform (React, TypeScript, C#, ASP.NET Core, Node.js) for 100K+ users across 50+ apps, cutting onboarding time 65% by automating user lifecycle management.",
      "Designed production GraphQL schemas around business capabilities with DataLoader batching, N+1 elimination, and persisted queries, cutting p95 API latency 35% across GraphQL and REST services.",
      "Implemented AuthN/AuthZ protocols (OAuth 2.0, JWT) with RBAC authorization, fine-grained ACLs, and field-level GraphQL access control with tenant isolation, cutting access provisioning effort 60%.",
      "Built complex React interfaces with reusable component design, Redux state management, and performance optimization, lifting admin task completion 40% through strong UI/UX craft.",
      "Cut MTTR 30% for high-scale, low-latency production services by leading on-call incident reviews and adding OpenTelemetry tracing, structured logs, and Grafana dashboards.",
    ],
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer · Full Stack, Java / React",
    place: "Chicago, IL",
    period: "Aug 2023 — Mar 2025",
    accent: "coral",
    bullets: [
      "Developed resilient C#, .NET, and Java microservices with RESTful APIs for user profile and content access serving 250K+ users, sustaining 99.9% availability through disciplined OO design.",
      "Shipped complex React and TypeScript interfaces using modern frontend architecture (component design, state management, performance optimization), boosting student engagement 40%.",
      "Delivered OAuth 2.0 and JWT authentication with role-based authorization and ACLs for multi-tenant access control, securing data for thousands of learners and educators.",
      "Launched 12 features end to end with design, product, and engineering partners by translating business requirements into technical designs, data models, and API contracts.",
      "Raised release velocity 3x by building CI/CD automation (GitHub Actions, Jest) and observability dashboards, rotating on-call and driving incident reviews to root cause.",
    ],
  },
  {
    company: "Tata Steel",
    role: "Software Engineer · Java / Identity & Access Management",
    place: "India",
    period: "Apr 2018 — Aug 2023",
    accent: "lime",
    bullets: [
      "Architected Java and C# microservices and RESTful APIs for an enterprise user and access management platform serving 100K+ users across 20+ applications, improving API response time 40% at 99.99% uptime.",
      "Built IAM capabilities spanning user lifecycle management, RBAC authorization, ACLs, and SSO with OAuth 2.0 and JWT, cutting manual access provisioning 60% across business units.",
      "Applied distributed systems concepts (multithreading, parallelism, async/await worker queues, Kafka event streaming) to process access and audit events at scale, holding p99 latency low under peak load.",
      "Developed React and TypeScript admin dashboards for access review workflows with strong UI/UX craft, reducing manual review effort 50% for security teams.",
      "Reduced repeat incidents 45% by establishing observability practices (Grafana, Splunk), rotating on-call, and leading incident reviews that drove root cause fixes.",
    ],
  },
];

const projects: Project[] = [
  {
    title: "TradeSentinel",
    type: "Full stack intelligence",
    description:
      "A real-time insights product with an interactive React surface, GraphQL contracts, secure access, and an AI-assisted analysis path.",
    stack: ["React", "TypeScript", ".NET", "GraphQL", "PostgreSQL"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/",
    featured: true,
  },
  {
    title: "AskMyStore",
    type: "Agentic product",
    description:
      "A conversational commerce application that carries user intent through LangGraph orchestration, retrieval, sessions, and a polished interface.",
    stack: ["React", "Node.js", "LangGraph", "DynamoDB"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/",
    featured: true,
  },
  {
    title: "STRANGERS",
    type: "Web experience",
    description:
      "A deployed React application focused on clear interaction design, reusable UI structure, and responsive browser behavior.",
    stack: ["React", "JavaScript", "CSS"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/",
    featured: true,
  },
  {
    title: "oxide-hv",
    type: "Systems engineering",
    description:
      "A Rust hypervisor exploration that works close to the hardware boundary and makes low-level runtime concepts tangible.",
    stack: ["Rust", "Virtualization", "Systems"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/",
    featured: true,
  },
  {
    title: "Experimental Operating System",
    type: "Systems engineering",
    description:
      "An operating-system implementation spanning process management, memory, files, and a compiler toolchain.",
    stack: ["C", "Assembly", "OS"],
    source: "https://github.com/devthedevil/EXPOS",
  },
  {
    title: "Character Device Driver",
    type: "Kernel engineering",
    description:
      "A Linux character-device driver built to understand kernel interfaces, device I/O, and safe user-space communication.",
    stack: ["C", "Linux", "Kernel"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
  },
  {
    title: "LangChain Chat with Search",
    type: "AI application",
    description:
      "A search-augmented conversational workflow that combines tool use, retrieval, and answer synthesis.",
    stack: ["Python", "LangChain", "Search"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
  },
  {
    title: "16-Bit RISC Processor",
    type: "Computer architecture",
    description:
      "A hardware lab implementation that follows instructions from decode through execution at the processor level.",
    stack: ["Verilog", "RISC", "Hardware"],
    source: "https://github.com/devthedevil/Hardware-lab",
  },
  {
    title: "Real-time Stock Market Analysis",
    type: "Data platform",
    description:
      "A streaming market-data pipeline designed around event ingestion, transformation, and timely analysis.",
    stack: ["Kafka", "Streaming", "Analytics"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
  },
  {
    title: "CME MDP 3.0 Feed Handler",
    type: "Low-latency systems",
    description:
      "A C++ multicast market-data handler exploring packet decoding, order-book state, and latency-aware design.",
    stack: ["C++", "UDP", "Multicast"],
    source:
      "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
  },
  {
    title: "Pitch Perfect",
    type: "Mobile product",
    description:
      "An iOS audio application with recording, playback, and voice-effect interactions.",
    stack: ["Swift", "iOS", "AVFoundation"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
  },
  {
    title: "HireLoop",
    type: "Product engineering",
    description:
      "A hiring workflow product built around useful interactions and a cohesive end-to-end experience.",
    stack: ["Full Stack", "Product", "Web"],
    source: "https://github.com/devthedevil/hireloop",
  },
  {
    title: "AgentFlow",
    type: "Agent orchestration",
    description:
      "An agent workflow built with the OpenAI Agents SDK to explore tools, handoffs, and controlled execution.",
    stack: ["Python", "Agents", "Orchestration"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
  },
  {
    title: "Tic Tac Toe",
    type: "Mobile product",
    description:
      "An Android game implementation focused on state transitions, interaction feedback, and application structure.",
    stack: ["Android", "Java", "UI"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
  },
  {
    title: "MCP",
    type: "Developer platform",
    description:
      "An exploration of Model Context Protocol servers and the contracts that connect models to tools and context.",
    stack: ["MCP", "Tools", "Protocols"],
    source: "https://github.com/devthedevil/MCP",
  },
  {
    title: "Voting App",
    type: "Cloud platform",
    description:
      "A multi-service voting application deployed with Kubernetes to study orchestration and service boundaries.",
    stack: ["Kubernetes", "Docker", "Services"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
  },
];

const flowSteps = [
  {
    short: "01",
    label: "Intent",
    title: "Start with the human signal.",
    body: "A clear task, a fast interface, useful loading states, and feedback that makes the next action obvious.",
    note: "React · TypeScript · UI/UX",
  },
  {
    short: "02",
    label: "Contract",
    title: "Make the boundary legible.",
    body: "Business-shaped GraphQL and REST contracts keep clients productive without leaking implementation detail.",
    note: "GraphQL · REST · DataLoader",
  },
  {
    short: "03",
    label: "Trust",
    title: "Authorize every meaningful action.",
    body: "Identity, tenant isolation, RBAC, ACLs, and field-level policy belong inside the product design.",
    note: "OAuth 2.0 · JWT · IAM",
  },
  {
    short: "04",
    label: "Runtime",
    title: "Design for pressure, not the happy path.",
    body: "Resilient services, deliberate data models, asynchronous work, and low-latency paths carry the experience.",
    note: "Java · C#/.NET · Kafka",
  },
  {
    short: "05",
    label: "Signal",
    title: "Let production teach the next iteration.",
    body: "Traces, metrics, structured logs, on-call context, and honest incident reviews close the loop.",
    note: "OpenTelemetry · Grafana · RCA",
  },
];

const specialties = [
  {
    id: "01",
    title: "Product surfaces",
    body: "Rich interfaces should feel immediate, composed, and forgiving—even when the system behind them is complex.",
    tags: "React / TypeScript / Redux / UX",
  },
  {
    id: "02",
    title: "Service contracts",
    body: "An API is a promise. I care about capability-shaped schemas, predictable semantics, and efficient resolution.",
    tags: "GraphQL / REST / Java / .NET",
  },
  {
    id: "03",
    title: "Trust boundaries",
    body: "Security works best when authorization, tenancy, and privacy are designed into every layer from the start.",
    tags: "OAuth / JWT / RBAC / ACL",
  },
  {
    id: "04",
    title: "Runtime learning",
    body: "Production is part of the design process. Instrumentation and incident reviews turn surprises into better systems.",
    tags: "Telemetry / On-call / Reliability",
  },
];

const rotations = ["shape", "secure", "ship", "learn"];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className={diagonal ? "arrow diagonal" : "arrow"}>
      {diagonal ? "↗" : "→"}
    </span>
  );
}

export default function Home() {
  const [rotation, setRotation] = useState(0);
  const [activeFlow, setActiveFlow] = useState(0);
  const [projectMode, setProjectMode] = useState<"selected" | "all">("selected");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(
      () => setRotation((current) => (current + 1) % rotations.length),
      1800,
    );
    return () => window.clearInterval(timer);
  }, []);

  const visibleProjects = useMemo(
    () =>
      projectMode === "selected"
        ? projects.filter((project) => project.featured)
        : projects,
    [projectMode],
  );

  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}>
          <span>DK</span>
          <span className="wordmark-copy">DEV KUMAR / FULL STACK</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <div className={menuOpen ? "nav-links open" : "nav-links"} id="nav-links">
          <a href="#system" onClick={() => setMenuOpen(false)}>
            System
          </a>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Connect <Arrow diagonal />
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-noise" />
        <div className="hero-copy" id="main-content">
          <p className="eyebrow">
            Software engineer · End-to-end product systems
          </p>
          <h1>
            One experience.
            <br />
            <span>Every layer.</span>
          </h1>
          <div className="hero-statement">
            <span>I</span>
            <span className="rotating-word" aria-live="polite">
              {rotations[rotation]}
            </span>
            <span>the whole path.</span>
          </div>
          <p className="hero-deck">
            I build responsive interfaces and the secure, observable, low-latency
            systems behind them—carrying product intent from first interaction to
            production signal.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore the work <Arrow />
            </a>
            <a className="text-link" href="mailto:devkumar.dklv@gmail.com">
              devkumar.dklv@gmail.com <Arrow diagonal />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract end-to-end product system">
          <Image
            src={`${assetBase}/system-flow.png`}
            alt="An abstract interface flowing through API, security, service, data, and telemetry layers"
            width={1536}
            height={1024}
            priority
          />
          <div className="scan-line" />
          <div className="hero-caption">
            <span>REQUEST / 047</span>
            <strong>FLOW HEALTHY</strong>
            <span>99.99%</span>
          </div>
        </div>

        <div className="hero-metrics" aria-label="Selected engineering outcomes">
          <div>
            <strong>8+</strong>
            <span>years building</span>
          </div>
          <div>
            <strong>250K+</strong>
            <span>users served</span>
          </div>
          <div>
            <strong>35%</strong>
            <span>lower p95 latency</span>
          </div>
          <div>
            <strong>99.99%</strong>
            <span>uptime delivered</span>
          </div>
        </div>
      </section>

      <section className="system-section section-pad" id="system">
        <div className="section-intro">
          <p className="section-index">01 / THE SYSTEM</p>
          <h2>
            The handoff is
            <br />
            <em>part of the product.</em>
          </h2>
          <p>
            I care about what happens between the layers: where a user action
            becomes a contract, a policy decision, a resilient operation, and
            finally a signal we can learn from.
          </p>
        </div>

        <div className="flow-shell">
          <div className="flow-track" role="tablist" aria-label="Product request path">
            {flowSteps.map((step, index) => (
              <button
                key={step.label}
                type="button"
                role="tab"
                aria-selected={activeFlow === index}
                aria-controls="flow-detail"
                className={activeFlow === index ? "flow-node active" : "flow-node"}
                onClick={() => setActiveFlow(index)}
              >
                <span>{step.short}</span>
                <strong>{step.label}</strong>
              </button>
            ))}
            <div
              className="flow-progress"
              style={
                {
                  "--progress": `${(activeFlow / (flowSteps.length - 1)) * 100}%`,
                } as React.CSSProperties
              }
            />
          </div>
          <div className="flow-detail" id="flow-detail" role="tabpanel">
            <div className="detail-index">{flowSteps[activeFlow].short}</div>
            <div>
              <p className="micro-label">ACTIVE LAYER / {flowSteps[activeFlow].label}</p>
              <h3>{flowSteps[activeFlow].title}</h3>
              <p>{flowSteps[activeFlow].body}</p>
            </div>
            <div className="detail-note">{flowSteps[activeFlow].note}</div>
          </div>
        </div>
      </section>

      <section className="practice-section section-pad">
        <div className="practice-heading">
          <p className="section-index">02 / HOW I BUILD</p>
          <h2>
            Craft at the surface.
            <br />
            <em>Discipline underneath.</em>
          </h2>
        </div>
        <div className="practice-grid">
          {specialties.map((specialty) => (
            <article className="practice-card" key={specialty.id}>
              <div className="practice-id">{specialty.id}</div>
              <h3>{specialty.title}</h3>
              <p>{specialty.body}</p>
              <span>{specialty.tags}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section section-pad" id="work">
        <div className="section-intro experience-intro">
          <p className="section-index">03 / EXPERIENCE</p>
          <h2>
            Shipped.
            <br />
            <em>Measured. Improved.</em>
          </h2>
          <p>
            Eight years of building complex product systems across interface,
            service, access, data, and operations.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, experienceIndex) => (
            <article
              className={`experience-card ${experience.accent}`}
              key={experience.company}
            >
              <div className="experience-meta">
                <span className="experience-count">
                  {String(experienceIndex + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{experience.company}</h3>
                  <p>{experience.role}</p>
                </div>
                <div className="experience-date">
                  <span>{experience.period}</span>
                  <span>{experience.place}</span>
                </div>
              </div>
              <ol className="experience-bullets">
                {experience.bullets.map((bullet, bulletIndex) => (
                  <li key={bullet}>
                    <span>{String(bulletIndex + 1).padStart(2, "0")}</span>
                    <p>{bullet}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section section-pad" id="projects">
        <div className="projects-head">
          <div>
            <p className="section-index">04 / PROJECT LAB</p>
            <h2>
              Curiosity,
              <br />
              <em>made executable.</em>
            </h2>
          </div>
          <div className="project-controls" aria-label="Project view">
            <button
              type="button"
              className={projectMode === "selected" ? "active" : ""}
              onClick={() => setProjectMode("selected")}
            >
              Selected 04
            </button>
            <button
              type="button"
              className={projectMode === "all" ? "active" : ""}
              onClick={() => setProjectMode("all")}
            >
              All 16
            </button>
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article
              className={project.featured ? "project-card featured" : "project-card"}
              key={project.title}
            >
              <div className="project-topline">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.source} target="_blank" rel="noreferrer">
                  SourceCode <Arrow diagonal />
                </a>
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Technical Demo <Arrow diagonal />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-section section-pad" id="proof">
        <div className="proof-copy">
          <p className="section-index">05 / RESEARCH & PRACTICE</p>
          <h2>
            Go broad.
            <br />
            <em>Then go deep.</em>
          </h2>
          <p>
            My work moves between product engineering and first-principles
            exploration—from recommendation systems and agent workflows to
            kernels, processors, market-data pipelines, and virtualization.
          </p>
        </div>
        <div className="proof-grid">
          <a
            className="proof-card paper"
            href="https://ieeexplore.ieee.org/document/10094480"
            target="_blank"
            rel="noreferrer"
          >
            <span>IEEE PUBLICATION / 2023</span>
            <h3>Comparative Study of Movie Recommendation Systems</h3>
            <p>Feature engineering · evaluation · recommendation quality</p>
            <strong>
              Read paper <Arrow diagonal />
            </strong>
          </a>
          <div className="proof-stack">
            <a
              className="proof-card small"
              href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb"
              target="_blank"
              rel="noreferrer"
            >
              <span>REPRODUCIBLE WORK</span>
              <h3>Open the research notebook</h3>
              <strong>
                SourceCode <Arrow diagonal />
              </strong>
            </a>
            <a
              className="proof-card small"
              href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
              target="_blank"
              rel="noreferrer"
            >
              <span>CREDENTIAL</span>
              <h3>View publication certificate</h3>
              <strong>
                Certificate <Arrow diagonal />
              </strong>
            </a>
          </div>
        </div>
      </section>

      <section className="capability-strip" aria-label="Technical capabilities">
        <div className="ticker-track">
          {[
            "REACT",
            "TYPESCRIPT",
            "GRAPHQL",
            "JAVA",
            "C# / .NET",
            "NODE.JS",
            "POSTGRESQL",
            "KAFKA",
            "OAUTH 2.0",
            "KUBERNETES",
            "OBSERVABILITY",
            "SYSTEM DESIGN",
          ]
            .concat([
              "REACT",
              "TYPESCRIPT",
              "GRAPHQL",
              "JAVA",
              "C# / .NET",
              "NODE.JS",
              "POSTGRESQL",
              "KAFKA",
              "OAUTH 2.0",
              "KUBERNETES",
              "OBSERVABILITY",
              "SYSTEM DESIGN",
            ])
            .map((skill, index) => (
              <span key={`${skill}-${index}`}>
                {skill} <i>✦</i>
              </span>
            ))}
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <p className="section-index">06 / CONNECT</p>
        <div className="contact-grid">
          <h2>
            Let&apos;s build the
            <br />
            <em>whole experience.</em>
          </h2>
          <div className="contact-links">
            <a href="mailto:devkumar.dklv@gmail.com">
              <span>Email</span>
              <strong>devkumar.dklv@gmail.com</strong>
              <Arrow diagonal />
            </a>
            <a
              href="https://github.com/devthedevil"
              target="_blank"
              rel="noreferrer"
            >
              <span>Code</span>
              <strong>github.com/devthedevil</strong>
              <Arrow diagonal />
            </a>
            <a
              href="https://leetcode.com/u/dev_kumar_dklv/"
              target="_blank"
              rel="noreferrer"
            >
              <span>Practice</span>
              <strong>leetcode.com/u/dev_kumar_dklv</strong>
              <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="contact-signoff">
          <span>Dev Kumar</span>
          <span>Chicago, IL · 2026</span>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>
    </main>
  );
}
