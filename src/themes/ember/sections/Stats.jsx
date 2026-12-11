import { FadeUp } from "../ui/Reveal"

const Stats = () => (
  <FadeUp as="section" className="wrap stats" aria-label="At a glance" amount={0.3}>
    <div className="stat">
      <div className="stat-num">4+</div>
      <div className="stat-label">Years in production</div>
    </div>
    <div className="stat">
      <div className="stat-num">6+</div>
      <div className="stat-label">Systems owned solo</div>
    </div>
    <div className="stat">
      <div className="stat-num">39h</div>
      <div className="stat-label">Manual work automated monthly</div>
    </div>
    <div className="stat">
      <div className="stat-text">Multi-agent systems and orchestration</div>
      <div className="stat-label">Currently building</div>
    </div>
    <div className="stat">
      <div className="stat-text"><span className="dot" aria-hidden="true" />Open to roles</div>
      <div className="stat-label">AI Engineer, FDE, Agentic AI</div>
    </div>
  </FadeUp>
)

export default Stats
