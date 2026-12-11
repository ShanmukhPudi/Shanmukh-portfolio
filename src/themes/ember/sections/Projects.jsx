import { ArrowUpRight } from "lucide-react"
import { PROJECTS } from "../../../constants"
import hbp from "../../../assets/hbp.webp"
import dispatch from "../../../assets/dispatch.webp"
import fms from "../../../assets/fms.webp"
import personalRadio from "../../../assets/PersonalRadio.png"
import { MaskLines, FadeUp } from "../ui/Reveal"
import { HubCover, FashionCover } from "../ui/Covers"

// Optimised covers for this theme (the classic theme keeps using the originals).
// Projects without screenshots yet get a drawn cover instead.
const COVERS = { 1: hbp, 2: dispatch, 3: fms, 4: personalRadio }
const DRAWN = { 5: HubCover, 6: FashionCover }

// Cursor-following light, written straight to CSS vars so nothing re-renders
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
}

const Media = ({ id }) => {
  const Drawn = DRAWN[id]
  if (Drawn) return <Drawn />
  return <img src={COVERS[id]} alt="" loading="lazy" width="1400" height="933" />
}

const Projects = () => (
  <section id="projects" className="section wrap" aria-labelledby="projects-title">
    <div className="sec-head">
      <MaskLines as="h2" id="projects-title" className="h-display h-section" lines={["Built & building"]} />
      <span className="mono-note">{String(PROJECTS.length).padStart(2, "0")} projects</span>
    </div>

    <div className="proj-grid">
      {PROJECTS.map((p, i) => {
        const compact = p.size === "compact"
        return (
          <FadeUp
            as="article"
            key={p.id}
            delay={(i % 3) * 0.1}
            className={`card size-${p.size ?? "half"}`}
            onPointerMove={spotlight}
          >
            <div className="card-media">
              <Media id={p.id} />
            </div>
            <div className="card-body">
              <span className={`status ${p.status === "live" ? "is-live" : ""}`}>
                <span className="dot" aria-hidden="true" />
                {p.status === "live" ? "Live" : "In development"}
              </span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags" aria-label="Built with">
                {(compact ? p.tags.slice(0, 3) : p.tags).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {(p.demo || p.github) && (
                <div className="card-links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      {compact ? "Demo" : "Live demo"} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      Code <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </FadeUp>
        )
      })}
    </div>
  </section>
)

export default Projects
