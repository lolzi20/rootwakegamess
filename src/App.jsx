
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, House, Sparkles, Mail } from "lucide-react";
import "./App.css";
import "./Updates.css";
import Statistics from "./Statistics.jsx";
import GamesGrown from "./GamesGrown.jsx";
import { DISCORD_URL } from "./siteLinks.js";

const PORTFOLIO_URL = "/?view=portfolio";

const PS99_ART = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a98e0"/><stop offset="1" stop-color="#bfe8ff"/></linearGradient></defs>
  <rect width="1200" height="600" fill="url(#s)"/>
  <ellipse cx="300" cy="640" rx="560" ry="190" fill="#58b947"/>
  <ellipse cx="920" cy="650" rx="560" ry="200" fill="#46a53a"/>
  <g stroke="#1c2b4a" stroke-width="6">
    <circle cx="210" cy="400" r="95" fill="#f4a64a"/>
    <circle cx="180" cy="390" r="12" fill="#1c2b4a"/>
    <circle cx="240" cy="390" r="12" fill="#1c2b4a"/>
    <circle cx="470" cy="430" r="80" fill="#d9a46b"/>
    <circle cx="880" cy="410" r="92" fill="#fff"/>
    <circle cx="1070" cy="430" r="80" fill="#f58fc0"/>
    <ellipse cx="680" cy="400" rx="95" ry="125" fill="#f2a900"/>
  </g>
  <text x="600" y="150" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="96" font-weight="900" fill="#ffd93b" stroke="#1c2b4a" stroke-width="12" paint-order="stroke">PET SIMULATOR 99</text>
</svg>`
)}`;

const GAMES = [
  {
    name: "Blox Fruits", slug: "blox-fruits", placeId: "2753915549", color: "#713c32",
    images: ["https://media.pocketgamer.com/artwork/na-32894-1680735119/blox-fruits-icon.jpg", "https://bloxgames.io/data/image/game/blox-fruits/blox-fruits.png"],
  },
  {
    name: "RIVALS", slug: "rivals", placeId: "17625359962", color: "#304c73",
    images: ["https://slope2game.io/data/image/game/rivals/rivals.png", "https://bloxgames.io/data/image/game/rivals/rivals.png"],
  },
  {
    name: "99 Nights in the Forest", slug: "99-nights-in-the-forest", placeId: "126509999114328", color: "#31533e",
    images: ["https://spacewavesgame.io/data/image/game/99-nights-in-the-forest/99-nights-in-the-forest.png", "https://bloxgames.io/data/image/game/99-nights-in-the-forest/99-nights-in-the-forest.png", "https://slope2game.io/data/image/game/99-nights-in-the-forest/99-nights-in-the-forest.png"],
  },
  {
    name: "Brookhaven", slug: "brookhaven", placeId: "4924922222", color: "#6d5940",
    images: ["https://tr.rbxcdn.com/180DAY-dd996ac969cb40bbede0512178c95ce9/512/512/Image/Webp/noFilter", "https://bloxgames.io/data/image/game/brookhaven/brookhaven.png"],
  },
  {
    name: "Adopt Me!", slug: "adopt-me", placeId: "920587237", color: "#bd829e",
    images: ["https://tr.rbxcdn.com/180DAY-f9696103b1a8805524f874fc8a11429f/512/512/Image/Webp/noFilter", "https://bloxgames.io/data/image/game/adopt-me/adopt-me.png"],
  },
  {
    name: "Murder Mystery 2", slug: "murder-mystery-2", placeId: "142823291", color: "#753a43",
    images: ["https://bloxgames.io/data/image/game/murder-mystery-2/murder-mystery-2.png"],
  },
  {
    name: "Grow a Garden", slug: "grow-a-garden", placeId: "126884695634066", color: "#2f5a35",
    images: ["https://bloxgames.io/data/image/game/grow-a-garden/grow-a-garden.png", "https://slope2game.io/data/image/game/grow-a-garden/grow-a-garden.png"],
  },
  {
    name: "Steal a Brainrot", slug: "steal-a-brainrot", placeId: "109983668079237", color: "#5a2f6b",
    images: ["https://bloxgames.io/data/image/game/steal-a-brainrot/steal-a-brainrot.png", "https://slope2game.io/data/image/game/steal-a-brainrot/steal-a-brainrot.png"],
  },
  {
    name: "Dress to Impress", slug: "dress-to-impress", placeId: "15101393044", color: "#8a3f6a",
    images: ["https://bloxgames.io/data/image/game/dress-to-impress/dress-to-impress.png"],
  },
  {
    name: "Pet Simulator 99", slug: "pet-simulator-99", placeId: "8737899170", color: "#2f5f8a",
    images: ["https://wiki-media.bloxodes.com/3317771874/hubs/cover-9100fe3070b17286.png", "https://tr.rbxcdn.com/180DAY-b2b818bde92844d8127edf6e6b791ab4/512/512/Image/Png/noFilter", "https://bloxgames.io/data/image/game/pet-simulator-99/pet-simulator-99.png", PS99_ART],
  },
  {
    name: "Jailbreak", slug: "jailbreak", placeId: "606849621", color: "#2b3a52",
    images: ["https://bloxgames.io/data/image/game/jailbreak/jailbreak.png"],
  },
  {
    name: "Tower of Hell", slug: "tower-of-hell", placeId: "1962086868", color: "#7a3a2a",
    images: ["https://bloxgames.io/data/image/game/tower-of-hell/tower-of-hell.png"],
  },
];

const COLLAGE_ROWS = [
  { dir: "left", speed: 95, panels: [{ game: 6, w: 36 }, { game: 0, w: 28 }, { game: 4, w: 24 }, { game: 5, w: 20 }] },
  { dir: "left", speed: 115, panels: [{ game: 2, w: 24 }, { game: 1, w: 32 }, { game: 10, w: 28 }, { game: 7, w: 24 }] },
  { dir: "right", speed: 105, panels: [{ game: 3, w: 30 }, { game: 8, w: 24 }, { game: 9, w: 34 }, { game: 11, w: 20 }] },
];

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function PortalHome({ onOpenPortfolio }) {
  const root = useRef(null);
  const stage = useRef(null);

  const sim = useRef({
    target: 0, current: 0, raf: 0, last: 0, maxScale: 18, state: "idle",
  });

  const apply = useCallback((progress) => {
    if (!root.current || !stage.current) return;
    const eased = progress * progress * (3 - 2 * progress);
    const scale = Math.exp(Math.log(sim.current.maxScale) * eased);
    stage.current.style.transform = `scale(${scale})`;
    root.current.style.setProperty("--pull", String(progress));
    root.current.style.setProperty("--pull-eased", String(eased));
  }, []);

  const measure = useCallback(() => {
    if (!root.current || !stage.current) return;
    const rect = stage.current.getBoundingClientRect();
    root.current.style.setProperty("--hole-x", `${((rect.left + rect.width / 2) / window.innerWidth) * 100}%`);
    root.current.style.setProperty("--hole-y", `${((rect.top + rect.height / 2) / window.innerHeight) * 100}%`);
    const fontSize = parseFloat(getComputedStyle(stage.current).fontSize);
    sim.current.maxScale = (Math.max(window.innerWidth, window.innerHeight) * 1.35) / Math.max(fontSize * 0.5, 1);
  }, []);

  const tick = useCallback((now) => {
    const s = sim.current;
    const dt = Math.min(0.05, (now - s.last) / 1000);
    s.last = now;
    s.current += (s.target - s.current) * (1 - Math.exp(-dt * 7.5));
    apply(s.current);

    if (s.current >= 0.995 && s.state === "idle") {
      s.current = 1;
      s.state = "complete";
      apply(1);
      s.raf = 0;
      onOpenPortfolio();
      return;
    }

    if (Math.abs(s.target - s.current) > 0.0004) {
      s.raf = requestAnimationFrame(tick);
    } else {
      s.raf = 0;
    }
  }, [apply, onOpenPortfolio]);

  const startAnimation = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = performance.now();
    s.raf = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    measure();
    document.fonts?.ready?.then(measure);
    const s = sim.current;

    const onWheel = (event) => {
      event.preventDefault();
      if (s.state !== "idle") return;
      const multiplier = event.deltaMode === 1 ? 16 : 1;
      const delta = clamp(event.deltaY * multiplier, -100, 100);
      s.target = clamp(s.target + delta * 0.00115);
      startAnimation();
    };

    const onPointerMove = (event) => {
      root.current?.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      root.current?.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    };

    const onKeyDown = (event) => {
      if (s.state !== "idle" || event.target.closest?.("button, a, input, textarea")) return;
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        s.target = clamp(s.target + 0.12);
        startAnimation();
      }
      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        s.target = clamp(s.target - 0.12);
        startAnimation();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", measure);
    };
  }, [measure, startAnimation]);

  return (
    <main ref={root} className="home-portal">
      <div className="portal-bg" />
      <div className="portal-vignette" />

      <div className="blackhole-field" aria-hidden="true">
        <div className="blackhole-warp" />
        <div className="blackhole-lens" />
        <div className="blackhole-streaks" />
        <div className="blackhole-core" />
        <div className="blackhole-flare" />
      </div>

      <div ref={stage} className="hero-stage">
        <section className="hero-content">
          <h1 className="hero-title"><span>ROOTWAKE</span></h1>
          <div className="hero-subtitle"><span>GROWTH</span></div>
        </section>
      </div>

      <div className="portal-noise" />
      <div className="portal-hint">SCROLL TO ENTER</div>
    </main>
  );
}

const TABS = [
  { id: "home", label: "Home", icon: House },
  { id: "studio", label: "Studio", icon: Sparkles },
];

function FloatingNav({ page, onNavigate }) {
  return (
    <header className="floating-nav">
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = page === id;
        return (
          <div className="nav-tab-wrap" key={id}>
            <button
              className={`nav-icon nav-icon-only${isActive ? " active" : ""}`}
              type="button"
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              title={label}
              onClick={() => onNavigate(id)}
            >
              <Icon size={19} />
            </button>
          </div>
        );
      })}

      <div className="nav-tab-wrap">
        <a
          className="nav-icon nav-icon-only"
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on Discord"
          title="Contact us on Discord"
        >
          <Mail size={19} />
        </a>
      </div>
    </header>
  );
}

const MOTION = [
  { zoom: 34, driftX: 47, driftY: 61, dx: 2.2, dy: 1.2, delay: -6 },
  { zoom: 41, driftX: 53, driftY: 39, dx: 1.4, dy: 2.0, delay: -19 },
  { zoom: 29, driftX: 43, driftY: 57, dx: 2.4, dy: 1.6, delay: -11 },
  { zoom: 46, driftX: 59, driftY: 37, dx: 1.2, dy: 2.2, delay: -27 },
  { zoom: 37, driftX: 41, driftY: 67, dx: 2.0, dy: 1.0, delay: -3 },
  { zoom: 31, driftX: 63, driftY: 45, dx: 1.6, dy: 2.1, delay: -23 },
  { zoom: 43, driftX: 49, driftY: 35, dx: 2.3, dy: 1.4, delay: -14 },
  { zoom: 27, driftX: 55, driftY: 51, dx: 1.1, dy: 1.8, delay: -31 },
  { zoom: 39, driftX: 37, driftY: 65, dx: 2.1, dy: 1.3, delay: -9 },
  { zoom: 33, driftX: 61, driftY: 42, dx: 1.5, dy: 2.4, delay: -21 },
  { zoom: 45, driftX: 45, driftY: 53, dx: 2.4, dy: 1.1, delay: -16 },
  { zoom: 30, driftX: 57, driftY: 40, dx: 1.3, dy: 2.0, delay: -29 },
];

const motion = (index) => {
  const m = MOTION[index % MOTION.length];
  return {
    "--zoom-dur": `${m.zoom}s`,
    "--drift-x-dur": `${m.driftX}s`,
    "--drift-y-dur": `${m.driftY}s`,
    "--dx": `${m.dx}%`,
    "--dy": `${m.dy}%`,
    "--delay": `${m.delay}s`,
  };
};

function GamePanel({ game, width, motionIndex }) {
  const sources = [`/games/${game.slug}.jpg`, ...game.images];
  const [sourceIndex, setSourceIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const failed = sourceIndex >= sources.length;
  const src = failed ? null : sources[sourceIndex];

  const handleError = () => {
    setLoaded(false);
    setSourceIndex((current) => current + 1);
  };

  return (
    <a
      className="collage-panel game-panel"
      href={`https://www.roblox.com/games/${game.placeId}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Play ${game.name} on Roblox`}
      title={`Play ${game.name}`}
      style={{ "--game-color": game.color, "--w": width, ...motion(motionIndex) }}
    >
      <span className={`panel-fallback${failed ? " show-name" : ""}`}>
        {failed && <strong>{game.name}</strong>}
      </span>
      {src && (
        <span className="panel-media">
          <span className="panel-drift">
            <img
              key={src}
              className={`panel-img${loaded ? " is-loaded" : ""}`}
              src={src}
              alt={`${game.name} Roblox artwork`}
              loading="eager"
              decoding="async"
              draggable="false"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={handleError}
            />
          </span>
        </span>
      )}
      <span className="game-panel-name">{game.name}</span>
    </a>
  );
}

function AbstractCollage() {
  return (
    <div className="collage" id="games" aria-label="Featured Roblox games">
      {COLLAGE_ROWS.map((row, rowIndex) => (
        <div className={`collage-row row-${rowIndex + 1}`} key={rowIndex}>
          <div
            className="collage-track"
            style={{
              "--row-duration": `${row.speed}s`,
              "--row-dir": row.dir === "right" ? "reverse" : "normal",
            }}
          >
            {[0, 1].map((copy) => (
              <div className="collage-set" key={copy} aria-hidden={copy === 1}>
                {row.panels.map((panel, i) => (
                  <GamePanel
                    key={`${GAMES[panel.game].slug}-${copy}`}
                    game={GAMES[panel.game]}
                    width={panel.w}
                    motionIndex={rowIndex * 4 + i}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="collage-shade" />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="pf-hero" id="top">
        <AbstractCollage />
        <div className="pf-hero-inner">
          <h1>
            We help games hit
            <br />
            the <em>Frontpage</em>
            <span className="green-dot">.</span>
          </h1>
          <div className="green-underline" />
          <p className="hero-description">
            Creator campaigns, short-form content and launch strategy that
            turn attention into players who stay.
          </p>
          <div className="hero-actions">
            <a href="#statistics" className="button-primary">View Statistics <ArrowUpRight size={17} /></a>
            <a href="#games-grown" className="button-secondary">Explore Games <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="hero-index">ROOTWAKE / 001</div>
      </section>

      <Statistics />
      <GamesGrown />
    </>
  );
}

function StudioPage() {
  return (
    <>
      <section className="pf-section" id="what-we-do">
        <div className="section-heading">
          <span className="section-kicker">01 / WHAT WE DO</span>
          <h2>More than just a launch.</h2>
        </div>
        <div className="do-grid">
          {[
            { number: "01", title: "Creator campaigns", description: "Connecting games with creators and audiences through organised campaigns." },
            { number: "02", title: "Short-form content", description: "Building attention through engaging content made for modern platforms." },
            { number: "03", title: "Launch strategy", description: "Planning launches with clear direction, timing and promotional focus." },
            { number: "04", title: "Community growth", description: "Helping projects build stronger communities and turn attention into players." },
          ].map((service) => (
            <article className="do-card" key={service.number}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowUpRight size={19} />
            </article>
          ))}
        </div>
      </section>

      <section className="pf-section alt" id="our-team">
        <div className="section-heading">
          <span className="section-kicker">02 / OUR TEAM</span>
          <h2>People behind the work.</h2>
        </div>
        <div className="team-grid">
          <article className="team-card">
            <div className="team-card-mark">R</div>
            <span>STUDIO</span>
            <h3>Rootwake Growth</h3>
            <p>A team bringing together creative thinking, coordination and a shared focus on helping Roblox projects grow.</p>
          </article>
          <article className="team-card team-card-placeholder">
            <div className="team-card-mark">+</div>
            <span>TEAM PROFILES</span>
            <h3>More to come.</h3>
            <p>Individual team profiles and roles will be added here.</p>
          </article>
        </div>
      </section>

      <section className="pf-section" id="work">
        <div className="section-heading">
          <span className="section-kicker">03 / OUR WORK</span>
          <h2>Ideas into impact.</h2>
        </div>
        <div className="experience-intro">
          <p>A closer look at the thinking, planning and creative direction behind the work at Rootwake Growth.</p>
        </div>
        <div className="work-grid">
          {[
            { number: "01", type: "STRATEGY", title: "Campaign direction", description: "Building a clear promotional direction around each game's audience, goals and identity.", art: "" },
            { number: "02", type: "CREATORS", title: "Creator campaigns", description: "Coordinating creator-led promotion to introduce games to relevant audiences.", art: "art-2" },
            { number: "03", type: "CONTENT", title: "Creative execution", description: "Bringing ideas to life through content and promotional creative built for discovery.", art: "art-3" },
          ].map((item) => (
            <article className="work-card" key={item.number}>
              <div className={`work-art ${item.art}`}>
                <span className="work-art-label">{item.number}</span>
              </div>
              <div className="work-body">
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-list" style={{ marginTop: "75px" }}>
          {[
            { number: "01", title: "Discover", description: "Understand the project, its audience and what it needs to achieve." },
            { number: "02", title: "Plan", description: "Set clear priorities, direction and a strategy for the work ahead." },
            { number: "03", title: "Create", description: "Coordinate campaigns, content and the creative work behind the project." },
            { number: "04", title: "Deliver", description: "Bring the plan together and review the results with the project." },
          ].map((step) => (
            <article className="process-step" key={step.number}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <ArrowUpRight size={20} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

const readPage = () =>
  new URLSearchParams(window.location.search).get("page") === "studio" ? "studio" : "home";

function Portfolio() {
  const [page, setPage] = useState(readPage);

  const navigate = useCallback((next) => {
    if (next === page) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }
    const params = new URLSearchParams(window.location.search);
    params.set("view", "portfolio");
    if (next === "studio") params.set("page", "studio");
    else params.delete("page");
    window.history.pushState({}, "", `/?${params.toString()}`);
    setPage(next);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [page]);

  useEffect(() => {
    const onPop = () => {
      setPage(readPage());
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <main className="portfolio-experience">
      <FloatingNav page={page} onNavigate={navigate} />
      {page === "studio" ? <StudioPage /> : <HomePage />}
    </main>
  );
}

export default function App() {
  const [portfolio, setPortfolio] = useState(
    () => new URLSearchParams(window.location.search).get("view") === "portfolio"
  );

  const openPortfolio = useCallback(() => {
    window.history.pushState({}, "", PORTFOLIO_URL);
    setPortfolio(true);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.title = portfolio
      ? "Rootwake Growth | Roblox Growth Studio"
      : "Rootwake Growth";
  }, [portfolio]);

  useEffect(() => {
    const handlePopState = () => {
      setPortfolio(
        new URLSearchParams(window.location.search).get("view") === "portfolio"
      );
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return portfolio ? <Portfolio /> : <PortalHome onOpenPortfolio={openPortfolio} />;
}
