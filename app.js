import {
  SITE,
  SERIES,
  UI_COPY,
  STATUS_META,
  CATEGORIES,
  PROJECTS,
  CAPABILITIES,
} from "./data/projects.js";

const STORAGE_LANG_KEY = "ufohead_projects_lang";

const state = {
  lang: readInitialLang(),
  category: "all",
  routeProjectId: readProjectIdFromHash(),
  lastHomeScrollY: 0,
};

function readInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "en" || param === "zh") return param;
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Ignore storage errors inside restricted preview sandboxes.
  }
  return "zh";
}

function saveLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage errors.
  }
}

function readProjectIdFromHash() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#project\/([a-z0-9-]+)$/);
  if (!match) return null;
  return PROJECTS.some((p) => p.id === match[1]) ? match[1] : null;
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHref(url) {
  const str = String(url ?? "").trim();
  if (str.startsWith("https://") || str.startsWith("mailto:") || str.startsWith("#")) {
    return esc(str);
  }
  return "#";
}

function t(field) {
  if (field && typeof field === "object" && !Array.isArray(field)) {
    return field[state.lang] ?? field.zh ?? "";
  }
  return field ?? "";
}

function getProject(id) {
  return PROJECTS.find((p) => p.id === id) || null;
}

function getCategoryLabel(categoryId) {
  const found = CATEGORIES.find((c) => c.id === categoryId);
  return found ? t(found) : categoryId;
}

function renderStatusDot(statusKey, dark = false) {
  const meta = STATUS_META[statusKey] || STATUS_META.live;
  const cls = dark && statusKey === "wip" ? "status-wip-dark" : meta.className;
  return `<span class="status-dot ${esc(cls)}">${esc(t(meta))}</span>`;
}

function renderExternalLink(link, variantClass = "") {
  const isMail = String(link.url || "").startsWith("mailto:");
  const targetAttr = isMail ? "" : ` target="_blank" rel="noopener noreferrer"`;
  const defaultClass = link.primary
    ? "btn btn-primary"
    : link.kind === "subscribe"
      ? "btn btn-accent-soft"
      : "btn";
  const baseClass = variantClass || defaultClass;
  const arrow = isMail ? "✉" : "↗";
  return `<a class="${baseClass}" href="${safeHref(link.url)}"${targetAttr}>${esc(t(link.label))} <span aria-hidden="true">${arrow}</span></a>`;
}

function renderHeader() {
  const copy = UI_COPY[state.lang];
  const isZh = state.lang === "zh";
  const header = document.getElementById("site-header");

  header.innerHTML = `
    <div class="container topbar-inner">
      <a class="brand" href="#top" data-action="go-home" aria-label="${esc(SITE.brand)}">
        <span class="brand-mark" aria-hidden="true">U</span>
        <span>${esc(SITE.brand)}</span>
      </a>
      <div class="topbar-right">
        <nav class="site-nav" aria-label="${isZh ? "主導覽" : "Primary navigation"}">
          <a href="#top" data-section="bento-wall">${esc(copy.navWall)}</a>
          <a href="#projects" data-section="projects">${esc(copy.navCatalog)}</a>
          <a href="#about" data-section="about">${esc(copy.navAbout)}</a>
        </nav>
        <div class="lang-switch" role="group" aria-label="Language switcher">
          <button type="button" class="lang-btn ${isZh ? "active" : ""}" data-action="set-lang" data-lang="zh" aria-pressed="${isZh}">中文</button>
          <button type="button" class="lang-btn ${!isZh ? "active" : ""}" data-action="set-lang" data-lang="en" aria-pressed="${!isZh}">English</button>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  const copy = UI_COPY[state.lang];
  const footer = document.getElementById("site-footer");
  footer.innerHTML = `
    <div class="container footer-inner">
      <span>© 2026 ${esc(SITE.owner)} · ${esc(t(SITE.location))}</span>
      <div class="footer-links">
        <a href="${safeHref(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${safeHref(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:${esc(SITE.email)}">Email</a>
        <span>${esc(copy.footerRight)}</span>
      </div>
    </div>
  `;
}

function renderNewsSeriesCard() {
  const copy = UI_COPY[state.lang];
  const series = SERIES["news-maniac"];
  const members = series.memberIds.map((id) => getProject(id)).filter(Boolean);

  return `
    <section class="bento-card bento-series" aria-labelledby="series-title">
      <div class="series-head">
        <div class="series-head-top">
          <div class="series-title-row">
            <h2 id="series-title" class="series-title">${esc(t(series.name))}</h2>
            <span class="series-pill">${esc(t(series.badge))}</span>
          </div>
          <span class="series-stats">${esc(t(series.aggregateStats))}</span>
        </div>
        <p class="series-tagline">${esc(t(series.tagline))}</p>
      </div>
      <div class="series-members">
        ${members
          .map((m) => {
            const isNewsletter = m.id === "ai-x-digest";
            const kindLabel = isNewsletter ? copy.seriesLabelRead : copy.seriesLabelListen;
            const primaryLink = m.links[0];
            const subscribeLink = m.links.find((l) => l.kind === "subscribe");
            return `
              <article class="series-member">
                <div class="series-member-head">
                  <img class="app-icon" src="${esc(m.icon)}" alt="${esc(t(m.name))}" width="50" height="50" />
                  <span class="series-member-badge">${esc(m.stickerBadge)}</span>
                </div>
                <div>
                  <h3 class="series-member-name">${esc(t(m.name))}</h3>
                  <div class="series-member-kind">${esc(kindLabel)}</div>
                </div>
                <p class="series-member-desc">${esc(t(m.shortDigest))}</p>
                <div class="series-member-actions">
                  <div class="series-member-links">
                    <a class="btn-link" href="${safeHref(primaryLink.url)}" target="_blank" rel="noopener noreferrer">${esc(isNewsletter ? copy.readShort : copy.listenShort)}</a>
                    ${
                      subscribeLink
                        ? `<a class="btn-link btn-link-coral" href="${safeHref(subscribeLink.url)}" target="_blank" rel="noopener noreferrer">${esc(copy.subscribeShort)}</a>`
                        : ""
                    }
                  </div>
                  <button type="button" class="btn btn-sm" data-action="open-project" data-id="${esc(m.id)}">${esc(copy.detailDetailsBtn)}</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
      <div class="series-disclosure">${esc(t(series.disclosure))}</div>
    </section>
  `;
}

function renderCatalogCards() {
  const copy = UI_COPY[state.lang];
  const filtered =
    state.category === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.category);

  if (!filtered.length) {
    return `<p class="section-sub">${esc(copy.detailEmptyFilter)}</p>`;
  }

  return filtered
    .map((p) => {
      const series = p.seriesId ? SERIES[p.seriesId] : null;
      return `
        <button type="button" class="catalog-card" data-action="open-project" data-id="${esc(p.id)}">
          <div class="catalog-top">
            <img class="app-icon" src="${esc(p.icon)}" alt="${esc(t(p.name))}" width="48" height="48" />
            <div style="min-width:0;flex:1;">
              <div class="card-badges">
                ${series ? `<span class="series-pill">${esc(t(series.name))}</span>` : ""}
                ${renderStatusDot(p.status)}
              </div>
              <h3 class="catalog-name">${esc(t(p.name))}</h3>
              <p class="catalog-sub">${esc(t(p.subtitle))}</p>
            </div>
          </div>
          <p class="catalog-desc">${esc(t(p.description))}</p>
          <div class="catalog-footer">
            <div class="catalog-tags">
              ${t(p.platformTags).map((tag) => `<span class="meta-pill">${esc(tag)}</span>`).join("")}
            </div>
            <span class="catalog-cta">${esc(copy.detailViewMore)}</span>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderHome() {
  const copy = UI_COPY[state.lang];
  const isZh = state.lang === "zh";
  const tube = getProject("tubesummary");
  const linebot = getProject("property-linebot");
  const babyCards = getProject("baby-contrast-cards");
  const podcastSync = getProject("podcast-sync");

  document.title = isZh
    ? `${SITE.brand} — 日常的小痛點 轉化為 順手的小工具`
    : `${SITE.brand} — Turning small daily friction into handy tools`;

  return `
    <div class="container">
      <div id="bento-wall" class="bento-grid">
        <section class="bento-card bento-intro" aria-labelledby="hero-title">
          <div>
            <div class="hero-eyebrow">${esc(copy.heroEyebrow)}</div>
            <h1 id="hero-title" class="hero-title">
              ${esc(copy.heroTitleLine1)}<br />
              ${esc(copy.heroTitleLine2)} <span class="hero-accent">${esc(copy.heroTitleAccent)}</span>
            </h1>
            <p class="hero-lead">${esc(copy.heroLead)}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:1.1rem;">
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-action="jump-section" data-section="projects">${esc(copy.heroCtaPrimary)}</button>
              <a class="btn" href="${safeHref(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.heroCtaGithub)}</a>
              <a class="btn" href="${safeHref(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.heroCtaLinkedin)}</a>
              <a class="btn" href="mailto:${esc(SITE.email)}">${esc(copy.heroCtaEmail)}</a>
            </div>
            <div class="hero-footer-strip">
              <span>${esc(copy.heroSummary)}</span>
              <span>${esc(t(SITE.location))}</span>
            </div>
          </div>
        </section>

        ${renderNewsSeriesCard()}

        <article class="bento-card bento-tube">
          <div class="card-head">
            <img class="app-icon" src="${esc(tube.icon)}" alt="${esc(t(tube.name))}" width="56" height="56" />
            <div class="card-head-meta">
              <div class="card-badges">
                ${renderStatusDot(tube.status)}
                <span class="meta-pill mono">${esc(tube.stickerBadge)}</span>
              </div>
              <h2 class="card-title">${esc(t(tube.name))}</h2>
              <p class="card-sub">${esc(t(tube.subtitle))}</p>
            </div>
          </div>
          <p class="card-desc">${esc(t(tube.description))}</p>
          <div class="spec-ribbon">
            ${copy.tubeSpecs.map((s) => `<span class="spec-chip">${esc(s)}</span>`).join("")}
          </div>
          <div class="card-actions">
            <div class="card-actions-left">
              ${renderExternalLink(tube.links[0], "btn btn-primary btn-sm")}
              ${renderExternalLink(tube.links[1], "btn btn-sm")}
            </div>
            <button type="button" class="btn-link" data-action="open-project" data-id="${esc(tube.id)}">${esc(copy.detailViewMore)}</button>
          </div>
        </article>

        <article class="bento-card bento-linebot">
          <div class="card-head">
            <img class="app-icon" src="${esc(linebot.icon)}" alt="${esc(t(linebot.name))}" width="56" height="56" />
            <div class="card-head-meta">
              <div class="card-badges">
                ${renderStatusDot(linebot.status)}
                <span class="meta-pill mono">DUAL BOT</span>
              </div>
              <h2 class="card-title">${esc(t(linebot.name))}</h2>
              <p class="card-sub">${esc(t(linebot.subtitle))}</p>
            </div>
          </div>
          <div class="bot-lanes">
            <div class="bot-lane">
              <span class="bot-lane-label">${esc(copy.linebotResidentLabel)}</span>
              <span class="bot-lane-text">${esc(copy.linebotResidentText)}</span>
            </div>
            <div class="bot-lane">
              <span class="bot-lane-label">${esc(copy.linebotAdminLabel)}</span>
              <span class="bot-lane-text">${esc(copy.linebotAdminText)}</span>
            </div>
          </div>
          <div class="card-actions">
            ${renderExternalLink(linebot.links[0], "btn btn-sm")}
            <button type="button" class="btn-link" data-action="open-project" data-id="${esc(linebot.id)}">${esc(copy.detailViewMore)}</button>
          </div>
        </article>

        <article class="bento-card bento-babycards">
          <div class="card-head">
            <img class="app-icon" src="${esc(babyCards.icon)}" alt="${esc(t(babyCards.name))}" width="56" height="56" />
            <div class="card-head-meta">
              <div class="card-badges">
                ${renderStatusDot(babyCards.status)}
                <span class="meta-pill mono">${esc(babyCards.stickerBadge)}</span>
              </div>
              <h2 class="card-title">${esc(t(babyCards.name))}</h2>
              <p class="card-sub">${esc(t(babyCards.subtitle))}</p>
            </div>
          </div>
          <p class="card-desc">${esc(t(babyCards.description))}</p>
          <div class="spec-ribbon">
            ${copy.babyCardsSpecs.map((s) => `<span class="spec-chip">${esc(s)}</span>`).join("")}
          </div>
          <div class="card-actions">
            <div class="card-actions-left">
              ${renderExternalLink(babyCards.links[0], "btn btn-primary btn-sm")}
              ${renderExternalLink(babyCards.links[1], "btn btn-sm")}
            </div>
            <button type="button" class="btn-link" data-action="open-project" data-id="${esc(babyCards.id)}">${esc(copy.detailViewMore)}</button>
          </div>
        </article>

        <article class="bento-card bento-podcastsync">
          <div class="card-head">
            <img class="app-icon" src="${esc(podcastSync.icon)}" alt="${esc(t(podcastSync.name))}" width="56" height="56" />
            <div class="card-head-meta">
              <div class="card-badges">
                ${renderStatusDot(podcastSync.status, true)}
              </div>
              <h2 class="card-title">${esc(t(podcastSync.name))}</h2>
              <p class="card-sub">macOS · Swift</p>
            </div>
          </div>
          <p class="card-desc">${esc(t(podcastSync.description))}</p>
          <div class="card-actions">
            <a class="btn btn-cream btn-sm" href="https://github.com/ufohead/PodcastSync" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <button type="button" class="btn-link btn-link-light" data-action="open-project" data-id="${esc(podcastSync.id)}">${esc(copy.detailViewMore)}</button>
          </div>
        </article>
      </div>

      <section id="projects" class="section-block" aria-labelledby="catalog-title">
        <div class="section-head">
          <div>
            <h2 id="catalog-title" class="section-title">${esc(copy.catalogHeading)}</h2>
            <p class="section-sub">${esc(copy.catalogSub)}</p>
          </div>
        </div>
        <div class="filter-tabs" role="tablist" aria-label="${isZh ? "分類篩選" : "Filter by category"}">
          ${CATEGORIES.map((c) => {
            const count =
              c.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === c.id).length;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${state.category === c.id}"
                class="filter-tab ${state.category === c.id ? "is-active" : ""}"
                data-action="set-category"
                data-category="${esc(c.id)}"
              >${esc(t(c))}<span class="catalog-count">(${count})</span></button>
            `;
          }).join("")}
        </div>
        <div id="catalog-grid" class="catalog-grid">
          ${renderCatalogCards()}
        </div>
      </section>

      <section id="about" class="section-block" aria-labelledby="about-title">
        <div class="bento-grid">
          <div class="bento-card bento-about">
            <div>
              <h2 id="about-title" class="section-title">${esc(copy.aboutHeading)}</h2>
              <div class="about-bio" style="margin-top:0.85rem;">
                <p>${esc(copy.aboutBio1)}</p>
                <p>${esc(copy.aboutBio2)}</p>
                <div class="about-stats-line">${esc(copy.aboutStats)}</div>
              </div>
            </div>
            <div class="cap-grid">
              ${CAPABILITIES.map(
                (cap) => `
                  <div class="cap-item">
                    <h3>${esc(t(cap.title))}</h3>
                    <p>${esc(t(cap.body))}</p>
                  </div>
                `
              ).join("")}
            </div>
          </div>

          <div class="bento-card bento-contact">
            <div>
              <h2 class="section-title">${esc(copy.supportHeading)}</h2>
              <p class="section-sub" style="margin-top:0.65rem;">${esc(copy.supportLead)}</p>
            </div>
            <div class="contact-actions">
              <a class="btn btn-primary" href="mailto:${esc(SITE.email)}"><span>${esc(copy.supportMailBtn)}</span><span aria-hidden="true">✉</span></a>
              <a class="btn" href="https://github.com/ufohead/tubeSummary-support/issues" target="_blank" rel="noopener noreferrer"><span>${esc(copy.supportIssueBtn.replace(" ↗", ""))}</span><span aria-hidden="true">↗</span></a>
              <a class="btn" href="${safeHref(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(copy.supportGithubBtn.replace(" ↗", ""))}</span><span aria-hidden="true">↗</span></a>
              <a class="btn" href="${safeHref(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(copy.supportLinkedinBtn.replace(" ↗", ""))}</span><span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderDetail(project) {
  const copy = UI_COPY[state.lang];
  const isZh = state.lang === "zh";
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const series = project.seriesId ? SERIES[project.seriesId] : null;
  const siblings = series
    ? series.memberIds
        .filter((id) => id !== project.id)
        .map((id) => getProject(id))
        .filter(Boolean)
    : [];

  document.title = `${t(project.name)} — ${SITE.brand}`;

  return `
    <div class="container-inner">
      <div class="detail-top-row">
        <button type="button" class="btn btn-sm" data-action="go-home">${esc(copy.backHome)}</button>
        <span class="meta-pill mono">${String(idx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}</span>
      </div>

      <section class="detail-hero-card" aria-labelledby="detail-title">
        <img class="app-icon" src="${esc(project.icon)}" alt="${esc(t(project.name))}" width="100" height="100" />
        <div>
          <div class="card-badges">
            ${series ? `<span class="series-pill">${esc(t(series.name))}</span>` : ""}
            ${renderStatusDot(project.status)}
            <span class="meta-pill mono">${esc(project.stickerBadge)}</span>
          </div>
          <h1 id="detail-title" class="detail-title">${esc(t(project.name))}</h1>
          <p class="detail-desc">${esc(t(project.description))}</p>
          ${
            project.status === "private-prod" || project.status === "wip"
              ? `<p class="detail-notice">${esc(copy.detailNoticePrivate)}</p>`
              : ""
          }
          <div class="detail-links">
            ${project.links.map((link) => renderExternalLink(link)).join("")}
          </div>
        </div>
      </section>

      <div class="detail-specs">
        <div class="detail-spec-cell">
          <div class="detail-spec-label">${isZh ? "狀態" : "STATUS"}</div>
          <div class="detail-spec-value">${esc(t(STATUS_META[project.status]))}</div>
        </div>
        <div class="detail-spec-cell">
          <div class="detail-spec-label">${isZh ? "分類" : "CATEGORY"}</div>
          <div class="detail-spec-value">${esc(getCategoryLabel(project.category))}</div>
        </div>
        <div class="detail-spec-cell">
          <div class="detail-spec-label">${isZh ? "平台" : "PLATFORMS"}</div>
          <div class="detail-spec-value">${esc(t(project.platformTags).join(" · "))}</div>
        </div>
        <div class="detail-spec-cell">
          <div class="detail-spec-label">${isZh ? "最後校對" : "VERIFIED"}</div>
          <div class="detail-spec-value mono">${esc(SITE.updated)}</div>
        </div>
      </div>

      <section class="detail-section" aria-labelledby="detail-features-title">
        <h2 id="detail-features-title">${esc(copy.detailFeatures)}</h2>
        <div class="detail-features">
          ${t(project.features)
            .map(
              (f) => `
              <article class="detail-feature-card">
                <h3>${esc(f.title)}</h3>
                <p>${esc(f.body)}</p>
              </article>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="detail-section detail-split">
        <div class="detail-box">
          <h2 style="font-size:1.15rem;margin-bottom:0.85rem;">${esc(copy.detailHighlights)}</h2>
          <ul class="highlight-list">
            ${t(project.highlights).map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h2 style="font-size:1.15rem;margin-bottom:0.85rem;">${esc(copy.detailStack)}</h2>
          <div class="stack-list">
            ${project.stack.map((s) => `<span class="meta-pill mono">${esc(s)}</span>`).join("")}
          </div>
        </div>
      </section>

      ${
        siblings.length
          ? `
        <section class="detail-section" aria-labelledby="siblings-title">
          <h2 id="siblings-title">${esc(copy.detailSeriesMore)}</h2>
          <div class="series-siblings">
            ${siblings
              .map(
                (s) => `
                <button type="button" class="sibling-card" data-action="open-project" data-id="${esc(s.id)}">
                  <img class="app-icon" src="${esc(s.icon)}" alt="${esc(t(s.name))}" width="48" height="48" />
                  <div>
                    <div class="card-badges">
                      <span class="series-member-badge">${esc(s.stickerBadge)}</span>
                    </div>
                    <h3 class="catalog-name">${esc(t(s.name))}</h3>
                    <p class="catalog-sub">${esc(t(s.subtitle))}</p>
                  </div>
                </button>
              `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }

      <section class="detail-section" aria-labelledby="detail-faq-title">
        <h2 id="detail-faq-title">${esc(copy.detailFaq)}</h2>
        <div class="faq-list">
          ${t(project.faq)
            .map(
              (item) => `
              <details>
                <summary>${esc(item.q)}</summary>
                <p>${esc(item.a)}</p>
              </details>
            `
            )
            .join("")}
        </div>
      </section>

      <nav class="detail-pager" aria-label="${isZh ? "前後作品導覽" : "Project navigation"}">
        <a class="pager-link" href="#project/${esc(prev.id)}" data-action="open-project" data-id="${esc(prev.id)}">
          <span class="pager-dir">${esc(copy.detailPrev)}</span>
          <span class="pager-title">${esc(t(prev.name))}</span>
        </a>
        <a class="pager-link pager-link-next" href="#project/${esc(next.id)}" data-action="open-project" data-id="${esc(next.id)}">
          <span class="pager-dir">${esc(copy.detailNext)}</span>
          <span class="pager-title">${esc(t(next.name))}</span>
        </a>
      </nav>
    </div>
  `;
}

function renderApp() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
  renderHeader();
  renderFooter();

  const root = document.getElementById("app-root");
  if (state.routeProjectId) {
    const project = getProject(state.routeProjectId);
    if (project) {
      root.innerHTML = renderDetail(project);
      return;
    }
    state.routeProjectId = null;
  }
  root.innerHTML = renderHome();
}

function openProject(id) {
  if (!getProject(id)) return;
  if (!state.routeProjectId) {
    state.lastHomeScrollY = window.scrollY;
  }
  state.routeProjectId = id;
  if (window.location.hash !== `#project/${id}`) {
    window.history.pushState(null, "", `#project/${id}`);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: "auto" });
  document.getElementById("app-root").focus({ preventScroll: true });
}

function goHome(targetSectionId = null) {
  const wasDetail = Boolean(state.routeProjectId);
  state.routeProjectId = null;
  if (targetSectionId) {
    if (window.location.hash !== `#${targetSectionId}`) {
      window.history.pushState(null, "", `#${targetSectionId}`);
    }
  } else if (window.location.hash.startsWith("#project/")) {
    window.history.pushState(null, "", window.location.pathname + window.location.search);
  }
  renderApp();
  if (targetSectionId) {
    const el = document.getElementById(targetSectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
  if (wasDetail) {
    window.scrollTo({ top: state.lastHomeScrollY, behavior: "auto" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateCategoryFilter(categoryId) {
  state.category = categoryId;
  document.querySelectorAll("[data-action='set-category']").forEach((btn) => {
    const active = btn.dataset.category === categoryId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  const grid = document.getElementById("catalog-grid");
  if (grid) {
    grid.innerHTML = renderCatalogCards();
  }
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const navSection = event.target.closest(".site-nav a[data-section]");
    if (navSection) {
      event.preventDefault();
      goHome(navSection.dataset.section);
      return;
    }

    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;

    const action = trigger.dataset.action;
    if (action === "set-lang") {
      const nextLang = trigger.dataset.lang;
      if (nextLang !== state.lang && (nextLang === "zh" || nextLang === "en")) {
        state.lang = nextLang;
        saveLang(nextLang);
        renderApp();
      }
      return;
    }

    if (action === "open-project") {
      event.preventDefault();
      openProject(trigger.dataset.id);
      return;
    }

    if (action === "go-home") {
      event.preventDefault();
      goHome(null);
      return;
    }

    if (action === "jump-section") {
      event.preventDefault();
      goHome(trigger.dataset.section);
      return;
    }

    if (action === "set-category") {
      updateCategoryFilter(trigger.dataset.category || "all");
    }
  });

  window.addEventListener("hashchange", () => {
    const nextId = readProjectIdFromHash();
    if (nextId !== state.routeProjectId) {
      state.routeProjectId = nextId;
      renderApp();
      window.scrollTo({ top: nextId ? 0 : state.lastHomeScrollY, behavior: "auto" });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.routeProjectId) {
      goHome(null);
    }
  });
}

bindEvents();
renderApp();
