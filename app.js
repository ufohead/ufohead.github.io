import {
  SITE,
  UI_COPY,
  STATUS_META,
  CATEGORIES,
  MILESTONES,
  PROJECTS,
  CAPABILITIES,
} from "./data/projects.js";

const STORAGE_LANG_KEY = "ufohead_portfolio_lang";

const state = {
  lang: readInitialLang(),
  category: "all",
  routeProjectId: readProjectIdFromHash(),
  lastHomeScrollY: 0,
  hasPlayedMatIntro: false,
};

function readInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "en" || param === "zh") return param;
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Ignore storage access errors in restricted preview sandboxes.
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
  const exists = PROJECTS.some((p) => p.id === match[1]);
  return exists ? match[1] : null;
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

function renderStatusBadge(statusKey) {
  const meta = STATUS_META[statusKey] || STATUS_META.live;
  return `<span class="status-badge ${esc(meta.className)}">${esc(t(meta))}</span>`;
}

function renderExternalLink(link, sizeClass = "") {
  const isMail = String(link.url || "").startsWith("mailto:");
  const targetAttr = isMail ? "" : ` target="_blank" rel="noopener noreferrer"`;
  const btnClass = link.primary ? "btn btn-primary" : "btn";
  const cls = sizeClass ? `${btnClass} ${sizeClass}` : btnClass;
  const arrow = isMail ? "✉" : "↗";
  return `<a class="${cls}" href="${safeHref(link.url)}"${targetAttr}>${esc(t(link.label))} <span aria-hidden="true">${arrow}</span></a>`;
}

function renderHeader() {
  const copy = UI_COPY[state.lang];
  const header = document.getElementById("site-header");
  const isZh = state.lang === "zh";

  header.innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="#top" data-action="go-home" aria-label="${esc(SITE.brand)}">
        <span class="brand-mark" aria-hidden="true">AI</span>
        <span>${esc(SITE.brand)}</span>
      </a>
      <div class="header-right">
        <nav class="site-nav" aria-label="${isZh ? "主導覽" : "Primary navigation"}">
          <a href="#featured" data-section="featured">${esc(copy.navFeatured)}</a>
          <a href="#projects" data-section="projects">${esc(copy.navAll)}</a>
          <a href="#building" data-section="building">${esc(copy.navBuilding)}</a>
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
        <a href="mailto:${esc(SITE.email)}">Email</a>
        <span>${esc(copy.footerRight)}</span>
      </div>
    </div>
  `;
}

function renderPreviewStage(key) {
  const isZh = state.lang === "zh";

  if (key === "tubesummary") {
    return `
      <div class="preview-stage" aria-hidden="true">
        <div class="preview-card">
          <div class="preview-bar">
            <span>HOVER PREVIEW</span>
            <span class="preview-chip preview-chip-hi">v2.3.0</span>
          </div>
          <div class="preview-scores">
            <span class="preview-chip preview-chip-ok">${isZh ? "實用 9/10" : "Utility 9/10"}</span>
            <span class="preview-chip">${isZh ? "娛樂 6/10" : "Fun 6/10"}</span>
          </div>
          <p class="preview-muted">${isZh ? "3 秒串流摘要、標題黨警示、章節時間軸與 4 輪上下文追問。" : "3s hover summary, clickbait guard, chapters, and 4-turn Q&amp;A."}</p>
          <div class="stack-pills">
            <span class="preview-chip">8 APIs</span>
            <span class="preview-chip">Ollama</span>
            <span class="preview-chip">${isZh ? "免 Key" : "Keyless"}</span>
          </div>
        </div>
        <div class="preview-card preview-card-offset">
          <div class="preview-bar">
            <span>GRID VIEW 2.0</span>
            <span class="preview-chip">${isZh ? "零 AI 消耗" : "0 API"}</span>
          </div>
          <div class="preview-grid-2x2">
            <div class="preview-grid-cell" style="background:#ffe6a8;">1×2</div>
            <div class="preview-grid-cell" style="background:#d6e4ff;">2×2</div>
            <div class="preview-grid-cell" style="background:#cfe9e6;">1+3</div>
            <div class="preview-grid-cell" style="background:#ffd5cc;">4×4</div>
          </div>
          <p class="preview-muted">${isZh ? "拖曳零重載換位 · 單格放大 (Z) · 輪巡省電模式。" : "Drag-swap without reload · Z zoom focus · Patrol mode."}</p>
        </div>
      </div>
    `;
  }

  if (key === "property-linebot") {
    return `
      <div class="preview-stage" aria-hidden="true">
        <div class="preview-card">
          <div class="preview-bar">
            <span>${isZh ? "住戶端 Bot" : "Resident Bot"}</span>
            <span class="preview-chip preview-chip-ok">LINE</span>
          </div>
          <div class="chat-bubble chat-user">${isZh ? "B2 梯廳燈管閃爍，想報修。" : "B2 elevator lobby light is flickering."}</div>
          <div class="chat-bubble chat-bot">${isZh ? "已檢查無重複單號，完成報修登記並通知物業。" : "Deduplicated &amp; logged. Property office notified."}</div>
          <div class="chat-bubble chat-user">${isZh ? "查社區門口公車" : "Next bus at gate?"}</div>
        </div>
        <div class="preview-card preview-card-offset">
          <div class="preview-bar">
            <span>${isZh ? "管理中心端" : "Admin Bot"}</span>
            <span class="preview-chip preview-chip-hi">Gemini</span>
          </div>
          <div class="chat-bubble chat-user">${isZh ? "上傳廠商電梯會勘紀錄" : "Upload vendor inspection notes"}</div>
          <div class="chat-bubble chat-admin">${isZh ? "GAS + Gemini 已結構化摘要並歸檔至 Google 全家桶。" : "Parsed by Gemini via Apps Script and filed to Google Workspace."}</div>
        </div>
      </div>
    `;
  }

  if (key === "podcasts") {
    return `
      <div class="preview-stage" aria-hidden="true">
        <div class="preview-card">
          <div class="podcast-ep-row">
            <img class="icon-squircle" src="assets/icons/taiwan-daily.png" alt="" width="42" height="42" />
            <div>
              <div style="font-weight:700;font-size:0.86rem;">AI台灣日報</div>
              <div class="preview-muted">345+ eps · 8–13 min</div>
            </div>
          </div>
          <p style="font-size:0.8rem;font-weight:600;">EP346 [科技股回彈帶動台指期夜盤站上3萬6千點]</p>
          <div class="waveform">
            <span style="height:40%;"></span><span style="height:85%;"></span><span style="height:60%;"></span>
            <span style="height:100%;"></span><span style="height:48%;"></span><span style="height:78%;"></span>
            <span style="height:54%;"></span><span style="height:90%;"></span><span style="height:35%;"></span>
            <span style="height:70%;"></span><span style="height:45%;"></span>
          </div>
        </div>
        <div class="preview-card preview-card-offset">
          <div class="podcast-ep-row">
            <img class="icon-squircle" src="assets/icons/finance-daily.png" alt="" width="42" height="42" />
            <div>
              <div style="font-weight:700;font-size:0.86rem;">AI財經日報</div>
              <div class="preview-muted">103+ eps · 7–12 min</div>
            </div>
          </div>
          <p style="font-size:0.8rem;font-weight:600;">EP104 [台股盤前要聞：外資連續四日買超]</p>
          <div class="waveform">
            <span style="height:65%;"></span><span style="height:40%;"></span><span style="height:95%;"></span>
            <span style="height:72%;"></span><span style="height:100%;"></span><span style="height:44%;"></span>
            <span style="height:80%;"></span><span style="height:58%;"></span><span style="height:90%;"></span>
            <span style="height:42%;"></span><span style="height:62%;"></span>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="preview-stage" aria-hidden="true">
      <div class="preview-card preview-card-dark">
        <div class="preview-bar">
          <span>AI X Digest</span>
          <span class="preview-chip preview-chip-hi">${isZh ? "第 90 版" : "#90"}</span>
        </div>
        <div class="digest-item">
          <span class="digest-score">5 / 5 · ${isZh ? "資安 / Agent" : "Security"}</span>
          <span class="digest-title">${isZh ? "今日三件事：模型程式碼與 Agent 權限邊界" : "Top 3: Agent permissions and code safety"}</span>
        </div>
        <div class="digest-item">
          <span class="digest-score">4 / 5 · ${isZh ? "模型與工具" : "Models"}</span>
          <span class="digest-title">${isZh ? "7 今日新消息 · 4 舊聞更新 · 3 大神動態" : "7 new items · 4 follow-ups · 3 key voices"}</span>
        </div>
      </div>
      <div class="preview-card preview-card-offset">
        <div class="preview-bar">
          <span>07:00 CST</span>
          <span class="preview-chip">Buttondown</span>
        </div>
        <p class="preview-muted">${isZh ? "每天早上寄出當日精選版，每則皆附原始連結與廠商自報註記。" : "Sent daily at 07:00 Taipei time with direct source links and caveats."}</p>
        <div class="stack-pills">
          <span class="preview-chip">${isZh ? "可查證" : "Sourced"}</span>
          <span class="preview-chip">${isZh ? "雙色主題" : "Light/Dark"}</span>
        </div>
      </div>
    </div>
  `;
}

function renderFeaturedSection() {
  const copy = UI_COPY[state.lang];
  const tube = getProject("tubesummary");
  const linebot = getProject("property-linebot");
  const twDaily = getProject("ai-taiwan-daily");
  const finDaily = getProject("ai-finance-daily");
  const digest = getProject("ai-x-digest");

  return `
    <section id="featured" class="block" aria-labelledby="featured-title">
      <div class="block-head">
        <div>
          <h2 id="featured-title" class="block-title">${esc(copy.featuredHeading)}</h2>
          <p class="block-sub">${esc(copy.featuredSub)}</p>
        </div>
      </div>
      <div class="feature-stack">
        <article class="feature-panel" style="--tint:${esc(tube.tint)};">
          <div class="feature-body">
            <div class="feature-head">
              <img class="icon-squircle" src="${esc(tube.icon)}" alt="${esc(t(tube.name))}" width="58" height="58" />
              <div>
                <div class="feature-kicker">
                  ${renderStatusBadge(tube.status)}
                  <span class="tag-plain mono">v2.3.0</span>
                </div>
                <h3 class="feature-name">${esc(t(tube.name))}</h3>
              </div>
            </div>
            <p class="feature-summary">${esc(t(tube.description))}</p>
            <ul class="check-list">
              ${t(tube.bullets).map((b) => `<li><span class="check-icon" aria-hidden="true">✓</span><span>${esc(b)}</span></li>`).join("")}
            </ul>
            <div class="feature-actions">
              ${renderExternalLink(tube.links[0])}
              <button type="button" class="btn btn-ghost" data-action="open-project" data-id="${esc(tube.id)}">${esc(copy.detailDetailsBtn)}</button>
            </div>
          </div>
          ${renderPreviewStage("tubesummary")}
        </article>

        <article class="feature-panel" style="--tint:${esc(linebot.tint)};">
          <div class="feature-body">
            <div class="feature-head">
              <img class="icon-squircle" src="${esc(linebot.icon)}" alt="${esc(t(linebot.name))}" width="58" height="58" />
              <div>
                <div class="feature-kicker">
                  ${renderStatusBadge(linebot.status)}
                  <span class="tag-plain mono">2 BOTS</span>
                </div>
                <h3 class="feature-name">${esc(t(linebot.name))}</h3>
              </div>
            </div>
            <p class="feature-summary">${esc(t(linebot.description))}</p>
            <ul class="check-list">
              ${t(linebot.bullets).map((b) => `<li><span class="check-icon" aria-hidden="true">✓</span><span>${esc(b)}</span></li>`).join("")}
            </ul>
            <div class="feature-actions">
              <button type="button" class="btn btn-primary" data-action="open-project" data-id="${esc(linebot.id)}">${esc(copy.detailDetailsBtn)}</button>
              ${renderExternalLink(linebot.links[0])}
            </div>
          </div>
          ${renderPreviewStage("property-linebot")}
        </article>

        <article class="feature-panel" style="--tint:${esc(twDaily.tint)};">
          <div class="feature-body">
            <div class="feature-head">
              <img class="icon-squircle" src="${esc(twDaily.icon)}" alt="${esc(t(twDaily.name))}" width="54" height="54" />
              <img class="icon-squircle" src="${esc(finDaily.icon)}" alt="${esc(t(finDaily.name))}" width="54" height="54" style="margin-left:-1.1rem;" />
              <div>
                <div class="feature-kicker">
                  ${renderStatusBadge("live")}
                  <span class="tag-plain mono">2 SHOWS</span>
                </div>
                <h3 class="feature-name">${esc(copy.podcastPairName)}</h3>
              </div>
            </div>
            <p class="feature-summary">${esc(copy.podcastPairDesc)}</p>
            <ul class="check-list">
              ${copy.podcastPairBullets.map((b) => `<li><span class="check-icon" aria-hidden="true">✓</span><span>${esc(b)}</span></li>`).join("")}
            </ul>
            <div class="feature-actions">
              <button type="button" class="btn btn-primary" data-action="open-project" data-id="${esc(twDaily.id)}">${esc(copy.detailTaiwanBtn)}</button>
              <button type="button" class="btn" data-action="open-project" data-id="${esc(finDaily.id)}">${esc(copy.detailFinanceBtn)}</button>
            </div>
          </div>
          ${renderPreviewStage("podcasts")}
        </article>

        <article class="feature-panel" style="--tint:${esc(digest.tint)};">
          <div class="feature-body">
            <div class="feature-head">
              <img class="icon-squircle" src="${esc(digest.icon)}" alt="${esc(t(digest.name))}" width="58" height="58" />
              <div>
                <div class="feature-kicker">
                  ${renderStatusBadge(digest.status)}
                  <span class="tag-plain mono">ISSUE 90</span>
                </div>
                <h3 class="feature-name">${esc(t(digest.name))}</h3>
              </div>
            </div>
            <p class="feature-summary">${esc(t(digest.description))}</p>
            <ul class="check-list">
              ${t(digest.bullets).map((b) => `<li><span class="check-icon" aria-hidden="true">✓</span><span>${esc(b)}</span></li>`).join("")}
            </ul>
            <div class="feature-actions">
              ${renderExternalLink(digest.links[0])}
              ${renderExternalLink(digest.links[1])}
              <button type="button" class="btn btn-ghost" data-action="open-project" data-id="${esc(digest.id)}">${esc(copy.detailDetailsBtn)}</button>
            </div>
          </div>
          ${renderPreviewStage("ai-x-digest")}
        </article>
      </div>
    </section>
  `;
}

function renderDirectoryTiles() {
  const copy = UI_COPY[state.lang];
  const filtered =
    state.category === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.category);

  if (!filtered.length) {
    return `<p class="block-sub">${esc(copy.detailEmptyFilter)}</p>`;
  }

  return filtered
    .map(
      (p) => `
      <button type="button" class="tile" data-action="open-project" data-id="${esc(p.id)}">
        <div class="tile-top">
          <img class="icon-squircle" src="${esc(p.icon)}" alt="${esc(t(p.name))}" width="54" height="54" />
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.2rem;">
              <h3 class="tile-name">${esc(t(p.name))}</h3>
              ${renderStatusBadge(p.status)}
            </div>
            <p class="tile-sub">${esc(t(p.subtitle))}</p>
          </div>
        </div>
        <p class="tile-desc">${esc(t(p.description))}</p>
        <div class="tile-footer">
          <div class="tile-tags">
            ${t(p.platformTags).map((tag) => `<span class="tag-plain">${esc(tag)}</span>`).join("")}
          </div>
          <span class="tile-cta">${esc(copy.detailViewMore)}</span>
        </div>
      </button>
    `
    )
    .join("");
}

function renderHome() {
  const copy = UI_COPY[state.lang];
  const isZh = state.lang === "zh";
  const podcastSync = getProject("podcast-sync");
  const tubeSummary = getProject("tubesummary");

  document.title = isZh
    ? `${SITE.brand} — AI Side Projects 作品集`
    : `${SITE.brand} — AI Side Projects Portfolio`;

  const matClass = state.hasPlayedMatIntro ? "mat mat-settled" : "mat";
  state.hasPlayedMatIntro = true;

  return `
    <div class="container">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title">${esc(copy.heroTitle)}</h1>
          <div class="hero-tags" aria-label="${isZh ? "快速篩選分類" : "Quick category jump"}">
            ${CATEGORIES.filter((c) => c.id !== "all")
              .map(
                (c) =>
                  `<button type="button" class="tag" data-action="jump-category" data-category="${esc(c.id)}">${esc(t(c))}</button>`
              )
              .join("")}
            <button type="button" class="tag" data-action="jump-section" data-section="about">${esc(copy.navAbout)}</button>
          </div>
          <p class="hero-lead">${esc(copy.heroLead)}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-lg" data-action="jump-section" data-section="projects">${esc(copy.heroCtaPrimary)}</button>
            <a class="btn btn-lg" href="${safeHref(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.heroCtaGithub)} <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <aside class="${matClass}" aria-label="${isZh ? "作品貼紙板" : "Project sticker cutting mat"}">
          <div class="mat-grid">
            ${PROJECTS.map(
              (p, i) => `
              <div class="sticker-slot">
                <button
                  type="button"
                  class="sticker"
                  style="--tilt:${esc(p.tilt)};--delay:${i * 55}ms;"
                  data-action="open-project"
                  data-id="${esc(p.id)}"
                  aria-label="${esc(t(p.name))} — ${esc(t(p.subtitle))}"
                >
                  <img src="${esc(p.icon)}" alt="${esc(t(p.name))}" width="112" height="112" />
                  ${p.status === "wip" ? `<span class="sticker-wip-dot">WIP</span>` : ""}
                </button>
                <span class="sticker-label">${esc(t(p.shortName))}</span>
              </div>
            `
            ).join("")}
          </div>
          <div class="mat-stamp">
            <span>${esc(copy.matStampLeft)}</span>
            <span>${esc(copy.matStampRight)}</span>
          </div>
        </aside>
      </section>

      <section class="block" aria-labelledby="stats-title">
        <div class="block-head">
          <div>
            <h2 id="stats-title" class="block-title">${esc(copy.statsHeading)}</h2>
            <p class="block-sub">${esc(copy.statsSub)}</p>
          </div>
        </div>
        <div class="stat-shelf">
          ${MILESTONES.map(
            (m) => `
            <a href="#project/${esc(m.projectId)}" class="stat-card" data-action="open-project" data-id="${esc(m.projectId)}">
              <div class="stat-top">
                <img class="icon-squircle" src="${esc(m.icon)}" alt="${esc(t(m.title))}" width="44" height="44" />
                <span class="stat-value"><span class="mark">${esc(isZh ? m.value : m.valueEn)}</span></span>
              </div>
              <div class="stat-label">${esc(t(m.title))}</div>
              <div class="stat-meta">${esc(t(m.meta))}</div>
            </a>
          `
          ).join("")}
        </div>
      </section>

      ${renderFeaturedSection()}

      <section id="projects" class="block" aria-labelledby="all-title">
        <div class="block-head">
          <div>
            <h2 id="all-title" class="block-title">${esc(copy.allHeading)}</h2>
            <p class="block-sub">${esc(copy.allSub)}</p>
          </div>
        </div>
        <div class="filter-bar" role="tablist" aria-label="${isZh ? "分類篩選" : "Filter by category"}">
          ${CATEGORIES.map(
            (c) => `
            <button
              type="button"
              role="tab"
              aria-selected="${state.category === c.id}"
              class="tag ${state.category === c.id ? "is-active" : ""}"
              data-action="set-category"
              data-category="${esc(c.id)}"
            >${esc(t(c))}</button>
          `
          ).join("")}
        </div>
        <div id="project-tiles" class="tiles">
          ${renderDirectoryTiles()}
        </div>
      </section>

      <section id="building" class="block" aria-labelledby="building-title">
        <div class="block-head">
          <div>
            <h2 id="building-title" class="block-title">${esc(copy.buildingHeading)}</h2>
            <p class="block-sub">${esc(copy.buildingSub)}</p>
          </div>
        </div>
        <div class="project-list">
          <article class="project-card" style="--tint:#ffe0bf;">
            <div class="project-card-head">
              <img class="icon-squircle" src="${esc(podcastSync.icon)}" alt="PodcastSync" width="48" height="48" />
              <div>
                <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                  <span class="project-repo">ufohead/PodcastSync</span>
                  ${renderStatusBadge("wip")}
                </div>
                <span class="tile-sub">${esc(t(podcastSync.subtitle))}</span>
              </div>
            </div>
            <p class="project-desc">${esc(t(podcastSync.description))}</p>
            <ul class="check-list">
              ${t(podcastSync.bullets).map((b) => `<li><span class="check-icon" aria-hidden="true">✓</span><span>${esc(b)}</span></li>`).join("")}
            </ul>
            <div class="project-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="open-project" data-id="podcast-sync">${esc(copy.detailDetailsBtn)}</button>
              <a class="btn btn-sm" href="https://github.com/ufohead/PodcastSync" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </article>

          <article class="project-card" style="--tint:#d6e2f7;">
            <div class="project-card-head">
              <img class="icon-squircle" src="${esc(tubeSummary.icon)}" alt="TubeSummary Support" width="48" height="48" />
              <div>
                <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                  <span class="project-repo">ufohead/tubeSummary-support</span>
                  <span class="status-badge status-live">${isZh ? "公開" : "Public"}</span>
                </div>
                <span class="tile-sub">${isZh ? "說明文件 · 隱私權政策 · Issue 回報" : "Docs · Privacy policy · Issue tracker"}</span>
              </div>
            </div>
            <p class="project-desc">${
              isZh
                ? "TubeSummary 的公開說明與問題追蹤儲存庫，包含完整權限說明、隱私權政策（PRIVACY.md）以及回報 Bug 的表單入口。"
                : "Public documentation and issue tracker for TubeSummary, including permissions, PRIVACY.md, and bug report guidelines."
            }</p>
            <ul class="check-list">
              <li><span class="check-icon" aria-hidden="true">✓</span><span>${isZh ? "公開透明說明每一項擴充功能權限與本機儲存原則" : "Transparent documentation of permissions and local-only storage"}</span></li>
              <li><span class="check-icon" aria-hidden="true">✓</span><span>${isZh ? "開放 GitHub Issues 蒐集錯誤回報與新功能建議" : "Open GitHub Issues for bugs and feature requests"}</span></li>
              <li><span class="check-icon" aria-hidden="true">✓</span><span>${isZh ? "提供雙語 README，方便中文與英文使用者快速上手" : "Bilingual README covering setup, providers, and Grid View 2.0"}</span></li>
            </ul>
            <div class="project-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="open-project" data-id="tubesummary">${esc(isZh ? "TubeSummary 詳情" : "TubeSummary details")}</button>
              <a class="btn btn-sm" href="https://github.com/ufohead/tubeSummary-support" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </article>
        </div>
      </section>

      <section id="about" class="block" aria-labelledby="about-title">
        <div class="block-head">
          <h2 id="about-title" class="block-title">${esc(copy.aboutHeading)}</h2>
        </div>
        <div class="about-grid">
          <div class="about-bio">
            <p>${esc(copy.aboutBio1)}</p>
            <p>${esc(copy.aboutBio2)}</p>
            <div class="about-stats">${esc(copy.aboutStats)}</div>
            <div class="about-actions">
              <a class="btn btn-primary" href="${safeHref(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.aboutGithub)} ↗</a>
              <a class="btn" href="mailto:${esc(SITE.email)}">${esc(copy.aboutEmail)} ✉</a>
            </div>
          </div>
          <div>
            <h3 class="sr-only">${esc(copy.capHeading)}</h3>
            <div class="capabilities">
              ${CAPABILITIES.map((cap) => {
                const target = getProject(cap.linkProjectId);
                return `
                  <div class="cap-item">
                    <h3>${esc(t(cap.title))}</h3>
                    <p>${esc(t(cap.body))}</p>
                    ${
                      target
                        ? `<a class="cap-link" href="#project/${esc(target.id)}" data-action="open-project" data-id="${esc(target.id)}">${esc(t(target.shortName))} →</a>`
                        : ""
                    }
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="block" aria-labelledby="support-title">
        <div class="support-band">
          <div class="support-left">
            <h2 id="support-title" class="block-title">${esc(copy.supportHeading)}</h2>
            <p>${esc(copy.supportLead)}</p>
            <div class="support-links">
              ${PROJECTS.map(
                (p) =>
                  `<button type="button" class="tag" data-action="open-project" data-id="${esc(p.id)}">${esc(t(p.shortName))}</button>`
              ).join("")}
            </div>
          </div>
          <div class="support-right">
            <h3>${esc(copy.supportCardTitle)}</h3>
            <p>${esc(copy.supportCardDesc)}</p>
            <a class="btn btn-primary" href="mailto:${esc(SITE.email)}">${esc(copy.supportMailBtn)}</a>
            <a class="btn" href="https://github.com/ufohead/tubeSummary-support/issues" target="_blank" rel="noopener noreferrer">${esc(copy.supportIssueBtn)} ↗</a>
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

  document.title = `${t(project.name)} — ${SITE.brand}`;

  return `
    <div class="container-inner">
      <div class="detail-back-row">
        <button type="button" class="btn btn-sm" data-action="go-home">${esc(copy.backHome)}</button>
        <div class="detail-meta-row">
          ${renderStatusBadge(project.status)}
          <span class="tag-plain mono">${esc(project.id)}</span>
        </div>
      </div>

      <section class="detail-hero" style="--tint:${esc(project.tint)};" aria-labelledby="detail-title">
        <div class="detail-icon-wrap">
          <img src="${esc(project.icon)}" alt="${esc(t(project.name))}" width="148" height="148" />
          <span class="rank-sticker">${esc(project.stickerBadge)}</span>
        </div>
        <div class="detail-info">
          <div class="detail-meta-row">
            ${t(project.platformTags).map((tag) => `<span class="tag-plain">${esc(tag)}</span>`).join("")}
          </div>
          <h1 id="detail-title" class="detail-title">${esc(t(project.name))}</h1>
          <p class="detail-tagline">${esc(t(project.description))}</p>
          ${
            project.status === "private-prod" || project.status === "wip"
              ? `<p class="preview-muted" style="font-weight:600;">${esc(copy.detailNoticePrivate)}</p>`
              : ""
          }
          <div class="detail-actions">
            ${project.links.map((link) => renderExternalLink(link)).join("")}
          </div>
        </div>
      </section>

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

      <section class="detail-section detail-grid-2">
        <div class="detail-box">
          <h2 style="font-size:1.3rem;margin-bottom:0.85rem;">${esc(copy.detailHighlights)}</h2>
          <ul class="episode-list">
            ${t(project.highlights).map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h2 style="font-size:1.3rem;margin-bottom:0.85rem;">${esc(copy.detailStack)}</h2>
          <div class="stack-pills">
            ${project.stack.map((s) => `<span class="tag-plain mono">${esc(s)}</span>`).join("")}
          </div>
          <p class="preview-muted" style="margin-top:1rem;">${isZh ? `資料最後校對日期：${SITE.updated}` : `Last verified: ${SITE.updated}`}</p>
        </div>
      </section>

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
  const tiles = document.getElementById("project-tiles");
  if (tiles) {
    tiles.innerHTML = renderDirectoryTiles();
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

    if (action === "jump-category") {
      event.preventDefault();
      state.category = trigger.dataset.category || "all";
      goHome("projects");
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
