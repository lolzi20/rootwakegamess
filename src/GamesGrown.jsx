import { useState } from "react";
import "./GamesGrown.css";

const SLOTS = [null, null, null, null];

export default function GamesGrown() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="gg-section"
      id="games-grown"
      aria-labelledby="gg-title"
    >
      <div className="gg-heading">
        <span className="gg-kicker">OUR PORTFOLIO / 002</span>
        <h2 id="gg-title">
          Games we've <span>grown.</span>
        </h2>
        <p>
          A selection of projects and partnerships will be featured here.
        </p>
      </div>

      <div className="gg-row">
        {SLOTS.map((game, i) => (
          <article
            key={i}
            className={`gg-card${active === i ? " active" : ""}`}
            tabIndex={0}
            aria-label={`Project ${i + 1}: ${game?.name ?? "Coming soon"}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {game?.image && (
              <img
                className="gg-img"
                src={game.image}
                alt={game.name}
                loading="lazy"
              />
            )}

            <span className="gg-num">
              0{i + 1}
            </span>

            <div className="gg-info">
              <div className="gg-titlerow">
                <span className="gg-icon" />
                <h3>{game?.name ?? "Coming soon"}</h3>
              </div>

              <div className="gg-more">
                <p>
                  {game?.blurb ??
                    "Project details and results will be revealed here."}
                </p>

                <dl>
                  <div>
                    <dt>VISITS</dt>
                    <dd>{game?.visits ?? "—"}</dd>
                  </div>

                  <div>
                    <dt>MEMBERS</dt>
                    <dd>{game?.members ?? "—"}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="gg-foot">
        Projects will appear here as we launch and grow them.
      </p>
    </section>
  );
}