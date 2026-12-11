// Drawn covers for projects that have no screenshot yet.
// Pure SVG + CSS animation (see .cover rules in ember.css), so they cost no image bytes
// and stop moving under prefers-reduced-motion.

const W = 700
const H = 467

const DotGrid = ({ id }) => (
  <>
    <defs>
      <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="1.1" className="cv-dot" />
      </pattern>
      <radialGradient id={`${id}-fade`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#0B0D12" stopOpacity="0" />
        <stop offset="100%" stopColor="#0B0D12" stopOpacity="1" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <rect width={W} height={H} fill={`url(#${id}-fade)`} />
  </>
)

// Hub-and-spoke: agents around a control plane, one gated by an approval
const AGENTS = [
  { x: 130, y: 110, label: "planner" },
  { x: 570, y: 104, label: "coder" },
  { x: 610, y: 300, label: "reviewer" },
  { x: 430, y: 400, label: "career-ops" },
  { x: 180, y: 380, label: "rag" },
  { x: 86, y: 250, label: "jarvis" },
]
const HUB = { x: 350, y: 234 }

export const HubCover = () => (
  <svg className="cover" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diagram: six agents connected to a central control plane">
    <DotGrid id="hub-grid" />
    {AGENTS.map((a, i) => (
      <g key={a.label}>
        <line x1={HUB.x} y1={HUB.y} x2={a.x} y2={a.y} className="cv-edge" />
        <line
          x1={HUB.x} y1={HUB.y} x2={a.x} y2={a.y}
          className="cv-flow"
          style={{ animationDelay: `${i * -0.45}s` }}
        />
      </g>
    ))}
    {/* approval gate on the reviewer edge */}
    <rect x="468" y="253" width="18" height="18" rx="3" className="cv-gate" transform="rotate(45 477 262)" />

    <circle cx={HUB.x} cy={HUB.y} r="64" className="cv-ring" />
    <circle cx={HUB.x} cy={HUB.y} r="44" className="cv-hub" />
    <text x={HUB.x} y={HUB.y + 5} className="cv-hub-label" textAnchor="middle">OPS HUB</text>

    {AGENTS.map((a, i) => (
      <g key={`n-${a.label}`}>
        <circle cx={a.x} cy={a.y} r="9" className="cv-node" style={{ animationDelay: `${i * 0.3}s` }} />
        <text x={a.x} y={a.y + 30} className="cv-label" textAnchor="middle">{a.label}</text>
      </g>
    ))}
  </svg>
)

// Pose landmarks (MediaPipe-style) with a garment outline being fitted and a scan line
const JOINTS = [
  [350, 70], [350, 128], [292, 140], [408, 140], [268, 230], [432, 230],
  [258, 312], [442, 312], [316, 300], [384, 300], [312, 410], [388, 410],
]
const BONES = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [2, 8], [3, 9], [8, 9], [8, 10], [9, 11]]

export const FashionCover = () => (
  <svg className="cover" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustration: a pose skeleton with a garment outline being fitted">
    <DotGrid id="fashion-grid" />
    {BONES.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={JOINTS[a][0]} y1={JOINTS[a][1]} x2={JOINTS[b][0]} y2={JOINTS[b][1]} className="cv-edge" />
    ))}
    <path
      className="cv-garment"
      d="M300 124 L332 112 Q350 132 368 112 L400 124 L452 176 L424 206 L404 188 L404 318 L296 318 L296 188 L276 206 L248 176 Z"
    />
    {JOINTS.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={i === 0 ? 18 : 5} className={i === 0 ? "cv-head" : "cv-joint"} />
    ))}
    <rect x="200" y="0" width="300" height="2" className="cv-scan" />
    <text x="520" y="150" className="cv-label">pose: 12 landmarks</text>
    <text x="520" y="172" className="cv-label">garment: fitting</text>
  </svg>
)
