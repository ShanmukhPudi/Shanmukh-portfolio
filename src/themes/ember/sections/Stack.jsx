import { MaskLines, FadeUp } from "../ui/Reveal"

const GROUPS = [
  { n: "01", title: "Agentic AI", items: ["Multi-agent orchestration", "MCP / ACP", "LangGraph / LangChain", "RAG and embeddings", "Tool calling", "Human-in-the-loop"] },
  { n: "02", title: "Backend and data", items: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "ChromaDB", "JWT / RBAC"] },
  { n: "03", title: "Frontend and platform", items: ["React", "Next.js", "Tailwind CSS", "Docker", "CI/CD", "Cloudflare Workers"] },
]

const ALL = GROUPS.flatMap((g) => g.items)

const Stack = () => (
  <section id="stack" className="section wrap" aria-labelledby="stack-title">
    <div className="sec-head">
      <MaskLines as="h2" id="stack-title" className="h-display h-section" lines={["Tech stack"]} />
    </div>

    <div className="stack-grid">
      {GROUPS.map((g, i) => (
        <FadeUp key={g.n} delay={i * 0.1} className="stack-col">
          <h3 className="mono-label">{g.n} / {g.title}</h3>
          <ul>
            {g.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </FadeUp>
      ))}
    </div>

    {/* decorative ribbon, hidden from assistive tech since the lists above carry the content */}
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-set" key={copy}>
            {ALL.map((item) => (
              <span key={`${copy}-${item}`}>
                {item}
                <i>/</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Stack
