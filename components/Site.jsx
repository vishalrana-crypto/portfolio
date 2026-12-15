// Renders the whole portfolio from content/site.json.
// Edit content/site.json to change text, sections, order, colours and layout.

import Hero3D from "./Hero3D";

const FONTS = {
  modern: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  classic: 'Georgia, Cambria, "Times New Roman", Times, serif',
  elegant: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
};

// Only allow ordinary web, mail and phone links, and in-page anchors.
function safeHref(url) {
  if (typeof url !== "string") return null;
  const u = url.trim();
  if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(u)) return u;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(u)) return "https://" + u;
  return null;
}

function Link({ href, children, className }) {
  const h = safeHref(href);
  if (!h) return <span className={className}>{children}</span>;
  const external = /^https?:/i.test(h);
  return (
    <a className={className} href={h} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function Paragraphs({ text }) {
  if (!text) return null;
  return String(text)
    .split(/\n\s*\n/)
    .map((p, i) => <p key={i}>{p}</p>);
}

function initials(name) {
  return String(name || "")
    .replace(/^(dr|prof|mr|mrs|ms)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function Avatar({ p }) {
  return (
    <div className="avatar-frame">
      {p.photo ? (
        <img className="avatar" src={p.photo} alt={p.name || "Profile photo"} />
      ) : (
        <div className="avatar avatar-initials" aria-hidden="true">{initials(p.name)}</div>
      )}
    </div>
  );
}

function Hero({ p, t }) {
  const effect = ["particles", "globe", "waves", "shapes", "spline"].includes(t.effect3d) ? t.effect3d : "none";
  const cls = "hero" + (effect !== "none" ? " hero-3d" : "") + (effect === "spline" ? " hero-spline" : "");
  return (
    <section className={cls} id="top">
      {effect !== "none" && (
        <Hero3D effect={effect} spline={t.spline} primary={t.primary} accent={t.accent} dark={t.background === "dark"} />
      )}
      <div className="wrap hero-inner">
        <div className="hero-text">
          {p.institution && <div className="eyebrow">{p.institution}</div>}
          <h1>{p.name}</h1>
          {p.role && <div className="role">{p.role}</div>}
          {p.tagline && <p className="tagline">{p.tagline}</p>}
          <div className="hero-actions">
            {p.ctaText && (
              <Link className="btn btn-primary" href={p.ctaLink || "#contact"}>
                {p.ctaText}
              </Link>
            )}
            {(p.links || []).map((l, i) => (
              <Link key={i} className="btn btn-ghost" href={l.url}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="hero-media">
          <Avatar p={p} />
        </div>
      </div>
    </section>
  );
}

function SectionBody({ s, p }) {
  const items = Array.isArray(s.items) ? s.items : [];
  switch (s.type) {
    case "tags":
      return (
        <>
          <Paragraphs text={s.body} />
          <ul className="tags">
            {items.map((t, i) => (
              <li key={i}>{typeof t === "string" ? t : t?.title}</li>
            ))}
          </ul>
        </>
      );
    case "timeline":
      return (
        <>
          <Paragraphs text={s.body} />
          <ol className="timeline">
            {items.map((it, i) => (
              <li key={i}>
                <div className="tl-period">{it.period}</div>
                <div className="tl-content">
                  <h3>{it.title}</h3>
                  {it.subtitle && <div className="muted">{it.subtitle}</div>}
                  {it.description && <p>{it.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </>
      );
    case "cards":
      return (
        <>
          <Paragraphs text={s.body} />
          <div className="cards">
            {items.map((it, i) => (
              <article className="card" key={i}>
                <h3>{it.link ? <Link href={it.link}>{it.title}</Link> : it.title}</h3>
                {it.description && <p>{it.description}</p>}
                {Array.isArray(it.tags) && it.tags.length > 0 && (
                  <ul className="tags small">
                    {it.tags.map((t, j) => (
                      <li key={j}>{t}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </>
      );
    case "list":
      return (
        <>
          <Paragraphs text={s.body} />
          <ul className="plist">
            {items.map((it, i) => (
              <li key={i}>
                <div>
                  <strong>{it.link ? <Link href={it.link}>{it.title}</Link> : it.title}</strong>
                  {it.subtitle && <div className="muted">{it.subtitle}</div>}
                </div>
                {it.year && <span className="year">{it.year}</span>}
              </li>
            ))}
          </ul>
        </>
      );
    case "stats":
      return (
        <>
          <Paragraphs text={s.body} />
          <div className="stats">
            {items.map((it, i) => (
              <div className="stat" key={i}>
                <div className="stat-value">{it.value}</div>
                <div className="stat-label">{it.label}</div>
              </div>
            ))}
          </div>
        </>
      );
    case "contact":
      return (
        <div className="contact">
          <Paragraphs text={s.body} />
          <ul className="contact-list">
            {p.email && (
              <li>
                <span>Email</span>
                <Link href={"mailto:" + p.email}>{p.email}</Link>
              </li>
            )}
            {p.phone && (
              <li>
                <span>Phone</span>
                <Link href={"tel:" + String(p.phone).replace(/\s+/g, "")}>{p.phone}</Link>
              </li>
            )}
            {p.location && (
              <li>
                <span>Location</span>
                {p.location}
              </li>
            )}
            {(p.links || []).map((l, i) => (
              <li key={i}>
                <span>{l.label}</span>
                <Link href={l.url}>{l.url}</Link>
              </li>
            ))}
          </ul>
        </div>
      );
    default: // "text"
      return (
        <div className="prose">
          <Paragraphs text={s.body} />
        </div>
      );
  }
}

export default function Site({ data }) {
  const t = data?.theme || {};
  const p = data?.profile || {};
  const sections = (data?.sections || []).filter((s) => s && s.visible !== false);
  const style = {
    "--primary": t.primary || "#1e3a8a",
    "--accent": t.accent || "#f59e0b",
    "--font": FONTS[t.font] || FONTS.modern,
  };
  const cls = [
    "site",
    t.background === "dark" ? "theme-dark" : "theme-light",
    "layout-" + (["classic", "centered", "split"].includes(t.layout) ? t.layout : "classic"),
    t.rounded === false ? "square" : "",
  ].join(" ");

  return (
    <div className={cls} style={style}>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            {p.name}
          </a>
          <nav className="nav-links" aria-label="Sections">
            {sections.map((s) => (
              <a key={s.id} href={"#" + s.id}>
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="page">
        <Hero p={p} t={t} />
        <main>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className={"section sec-" + (s.type || "text")}>
              <div className="wrap">
                <h2>{s.title}</h2>
                <SectionBody s={s} p={p} />
              </div>
            </section>
          ))}
          <footer className="footer">
            <div className="wrap">
              © {new Date().getFullYear()} {p.name}
              {data?.meta?.footer ? " · " + data.meta.footer : ""}
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
