import { ArrowUpRight } from "lucide-react";
import "./Statistics.css";
import { DISCORD_URL } from "./siteLinks";

/* All figures are intentionally empty ("—") until real numbers exist. */
const SLOTS = [0, 1, 2, 3, 4, 5];
const LINE = "M0 190 C60 186 90 176 140 178 S220 160 270 150 S330 156 380 126 S450 118 490 84 S560 70 594 18";

function Statistics() {
  return (
    <section className="sx-section" id="statistics" aria-labelledby="sx-title">
      <div className="sx-head">
        <span className="sx-eyebrow"><i /> ROOTWAKE IN NUMBERS</span>
        <h2 id="sx-title">Growth speaks for <em>itself.</em></h2>
        <p>Real figures will appear here as we launch and grow projects.</p>
      </div>

      <div className="sx-grid">
        {/* Large card with the rising line */}
        <article className="sx-card sx-big">
          <span className="sx-tag">Coming soon</span>
          <div className="sx-num">—</div>
          <p className="sx-label">Community members reached across the projects we grow.</p>
          <a className="sx-link" href="#games-grown">Explore our games <span aria-hidden="true">›</span></a>

          <svg className="sx-chart" viewBox="0 0 600 220" aria-hidden="true">
            <defs>
              <linearGradient id="sxLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#1fae5e" /><stop offset="1" stopColor="#28e878" />
              </linearGradient>
              <linearGradient id="sxArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#28e878" stopOpacity="0.22" />
                <stop offset="1" stopColor="#28e878" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="sx-gridlines">
              <line x1="0" y1="60" x2="600" y2="60" /><line x1="0" y1="115" x2="600" y2="115" /><line x1="0" y1="170" x2="600" y2="170" />
            </g>
            <path className="sx-area" d={`${LINE} L594 220 L0 220 Z`} fill="url(#sxArea)" />
            <path className="sx-line" d={LINE} pathLength="1" />
            <circle className="sx-dot-glow" cx="594" cy="18" r="10" />
            <circle className="sx-dot" cx="594" cy="18" r="5" />
          </svg>
          <span className="sx-caption">Illustration only</span>
        </article>

        <article className="sx-card sx-a">
          <span className="sx-tag">Coming soon</span>
          <div className="sx-num">—</div>
          <p className="sx-label">Games in our portfolio.</p>
          <a className="sx-link" href="#games-grown">See the portfolio <span aria-hidden="true">›</span></a>
          <div className="sx-orbit" aria-hidden="true"><i /><i /><i /><i /></div>
        </article>

        <article className="sx-card sx-b">
          <span className="sx-tag">Coming soon</span>
          <div className="sx-num">—</div>
          <p className="sx-label">Our largest community.</p>
          <span className="sx-link sx-muted">Details to be added</span>
          <div className="sx-square" aria-hidden="true" />
        </article>

        <article className="sx-card sx-list">
          <div className="sx-num">—</div>
          <p className="sx-label">Of the biggest communities we've worked with.</p>
          <a className="sx-link" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Work with us <span aria-hidden="true">›</span></a>
          <ul className="sx-slots" aria-hidden="true">
            {SLOTS.map((s) => <li key={s}><i /><b /></li>)}
          </ul>
        </article>

        <article className="sx-card sx-cta">
          <div className="sx-cta-copy">
            <h3>Looking to work with us?</h3>
            <a className="sx-btn" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              Contact us <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="sx-mosaic" aria-hidden="true"><i /><i /><i /><i /></div>
        </article>
      </div>
    </section>
  );
}

export default Statistics;