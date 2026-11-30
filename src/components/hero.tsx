import { personal } from "@/lib/data";
import { ArrowDown, ArrowUpRight } from "./icons";

export function Hero() {
  return (
    <section className="hero page-shell" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" /> Software projects · 2026</p>
        <h1 id="hero-title">{personal.tagline}</h1>
        <p className="hero-description">
          Recent work spans serverless finance tools, developer infrastructure,
          and multimodal AI. I like making complex workflows easier to use and inspect.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore projects <ArrowDown />
          </a>
          <a className="text-link" href={personal.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
        </div>
        <p className="hero-footnote">Independent builds · open-source contributions · team projects</p>
      </div>

      <div className="hero-art" aria-label="DueClaim turns invoice information into an interest schedule and demand notice">
        <div className="art-topline">
          <span>Featured build</span>
          <span className="art-index">DC / 01</span>
        </div>
        <div className="docket-sheet">
          <div className="docket-brand">
            <span className="docket-symbol" aria-hidden="true">D</span>
            <span>DueClaim</span>
            <span className="docket-tag">CLAIM WORKFLOW</span>
          </div>
          <div className="docket-rule" />
          <div className="docket-row">
            <span className="docket-number">01</span>
            <span className="docket-label">Invoice details</span>
            <span className="docket-state">entered</span>
          </div>
          <div className="docket-row docket-row-active">
            <span className="docket-number">02</span>
            <span className="docket-label">Interest schedule</span>
            <span className="docket-state">auditable</span>
          </div>
          <div className="docket-row">
            <span className="docket-number">03</span>
            <span className="docket-label">Demand notice</span>
            <span className="docket-state">prepared</span>
          </div>
          <div className="docket-stamp">DECIMAL<br />ENGINE</div>
          <div className="docket-bottom">
            <span>Deterministic calculations</span>
            <span className="docket-arrow" aria-hidden="true">↗</span>
          </div>
        </div>
        <div className="art-caption">
          <span>01 — Featured project</span>
          <span>Python · AWS · React</span>
        </div>
      </div>
    </section>
  );
}
