import { NEWS_STATS } from "./news-stats.js";

const twStats = NEWS_STATS.shows["ai-taiwan-daily"];
const finStats = NEWS_STATS.shows["ai-finance-daily"];
const digestStats = NEWS_STATS.shows["ai-x-digest"];
const tubeStats = NEWS_STATS.extensions.tubesummary;
const totalPodcastEpisodes = twStats.episodeCount + finStats.episodeCount;
const digestEditionZh = digestStats.editionNumber
  ? `第 ${digestStats.editionNumber} 版`
  : digestStats.latestDateLabel;
const digestEditionEn = digestStats.editionNumber
  ? `Issue #${digestStats.editionNumber}`
  : digestStats.latestDateLabel;

const EN_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatTubeSummaryHighlightZh(tube) {
  const parts = [`版本 ${tube.versionBadge}`];
  const dateMatch = typeof tube.updatedDate === "string"
    ? tube.updatedDate.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    : null;
  if (dateMatch) {
    parts.push(`於 ${Number(dateMatch[1])} 年 ${Number(dateMatch[2])} 月 ${Number(dateMatch[3])} 日更新`);
  }
  if (tube.sizeLabel) {
    parts.push(`封裝大小約 ${tube.sizeLabel}`);
  }
  return `${parts.join("，")}。`;
}

function formatTubeSummaryHighlightEn(tube) {
  const parts = [`Version ${tube.versionBadge}`];
  const dateMatch = typeof tube.updatedDate === "string"
    ? tube.updatedDate.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    : null;
  if (dateMatch) {
    const monthName = EN_MONTH_NAMES[Number(dateMatch[2]) - 1];
    if (monthName) {
      parts.push(`updated ${monthName} ${Number(dateMatch[3])}, ${Number(dateMatch[1])}`);
    }
  }
  if (tube.sizeLabel) {
    parts.push(`packaged at ${tube.sizeLabel}`);
  }
  return `${parts.join(", ")}.`;
}

function formatPodcastEpisodeZh(ep) {
  return ep.durationMinutes ? `${ep.title} · ${ep.durationMinutes} 分鐘` : ep.title;
}

function formatPodcastEpisodeEn(ep) {
  return ep.durationMinutes ? `${ep.title} · ${ep.durationMinutes} min` : ep.title;
}

export const SITE = {
  brand: "ufohead's Projects",
  owner: "Sheng-Wen Tseng (ufohead)",
  location: { zh: "台北，台灣", en: "Taipei, Taiwan" },
  githubUrl: "https://github.com/ufohead",
  linkedinUrl: "https://www.linkedin.com/in/shengwentseng/",
  email: "ufohead@gmail.com",
  updated: NEWS_STATS.updatedAt,
};

export const SERIES = {
  "news-maniac": {
    id: "news-maniac",
    name: { zh: "新聞狂系列", en: "Newsaholic Series" },
    badge: { zh: "每日資訊流 · 3 項作品", en: "Daily Briefings · 3 Works" },
    tagline: {
      zh: "每天用聽的與用讀的，把台灣時事、台股財經與 AI Coding 動態濃縮成高訊噪比資訊流。",
      en: "Daily audio and written briefings turning Taiwan news, financial markets, and AI coding updates into high-signal digests.",
    },
    disclosure: {
      zh: "全系列明確標示 AI 輔助整理與公開來源，提醒對照原始報導查證。",
      en: "All editions disclose AI-assisted curation and point back to original public reporting.",
    },
    aggregateStats: {
      zh: `Podcast ${totalPodcastEpisodes} 集 · 電子報${digestEditionZh}`,
      en: `${totalPodcastEpisodes} Podcast eps · ${digestEditionEn}`,
    },
    memberIds: ["ai-taiwan-daily", "ai-finance-daily", "ai-x-digest"],
  },
};

export const UI_COPY = {
  zh: {
    navWall: "作品牆",
    navCatalog: "全部目錄",
    navAbout: "關於與聯絡",
    heroEyebrow: "TAIPEI · 2025–2026 · 7 PROJECTS",
    heroTitleLine1: "日常的小痛點",
    heroTitleLine2: "轉化為",
    heroTitleAccent: "順手的小工具",
    heroLead:
      "整理我用 AI 協作完成的 side projects，涵蓋新聞狂系列（兩檔每日 Podcast 與 AI Coding 電子報）、YouTube 摘要擴充功能、社區物業雙 LINE Bot、嬰兒黑白卡圖庫，以及開發中的 macOS App。",
    heroCtaPrimary: "瀏覽全部 7 項",
    heroCtaGithub: "GitHub ↗",
    heroCtaLinkedin: "LinkedIn ↗",
    heroCtaEmail: "Email",
    heroSummary: "5 項已上線 · 1 組私有部署 · 1 項開發中",
    catalogHeading: "全部作品目錄",
    catalogSub: "依系列與用途快速篩選，點擊卡片查看完整功能、技術堆疊與常見問題",
    aboutHeading: "關於我與作法",
    aboutBio1:
      "我是 Sheng-Wen Tseng（ufohead），住在台北的軟體開發者。這些專案從自己的日常需求出發，透過 AI 協作把想法快速做成能每天運作的工具與資訊流。",
    aboutBio2:
      "無論是通勤聽新聞、篩選 YouTube 影片、處理社區報修或整理育兒資源，我偏好輕量、隱私優先、少維護成本的架構。",
    aboutStats: "已上線公開 5 項（含新聞狂系列 3 項）· 社區實戰雙 Bot 1 組 · 開發中 Swift App 1 項",
    supportHeading: "想交流或回報問題？",
    supportLead:
      "使用 TubeSummary 遇到問題、想討論物業管理 LINE Bot 導入經驗，或對新聞狂系列工作流有興趣，歡迎直接聯繫。",
    supportMailBtn: "寄信至 ufohead@gmail.com",
    supportIssueBtn: "TubeSummary 問題回報 ↗",
    supportGithubBtn: "前往 GitHub ↗",
    supportLinkedinBtn: "前往 LinkedIn ↗",
    footerRight: "GitHub Pages 純靜態部署 · 無追蹤碼",
    backHome: "← 返回作品牆",
    detailFeatures: "核心功能",
    detailHighlights: "近期代表內容 / 亮點",
    detailStack: "技術與平台",
    detailFaq: "常見問題",
    detailDetailsBtn: "詳情",
    detailViewMore: "查看詳情 →",
    detailPrev: "← 上一個作品",
    detailNext: "下一個作品 →",
    detailSeriesMore: "新聞狂系列其他作品",
    detailEmptyFilter: "這個分類目前沒有作品。",
    detailNoticePrivate: "此專案程式碼為私有儲存庫，以下僅展示已公開架構與流程說明。",
    tubeSpecs: ["實用 9/10", "娛樂 6/10", "8 家 AI / 免 Key", "Grid View 2.0"],
    babyCardsSpecs: ["168 張原創", "14 主題", "PNG / SVG / PDF", "CC0 免費"],
    linebotResidentLabel: "住戶端",
    linebotResidentText: "線上報修、防頻繁與去重建議、周邊公車動態查詢",
    linebotAdminLabel: "管理中心",
    linebotAdminText: "會議/會勘紀錄與公告自動化、分責修繕處理系統、住戶私訊系統",
    listenShort: "收聽 ↗",
    readShort: "閱讀 ↗",
    subscribeShort: "訂閱 ↗",
    seriesLabelListen: "Podcast",
    seriesLabelRead: "電子報",
  },
  en: {
    navWall: "Projects",
    navCatalog: "Catalog",
    navAbout: "About",
    heroEyebrow: "TAIPEI · 2025–2026 · 7 PROJECTS",
    heroTitleLine1: "Turning small daily friction",
    heroTitleLine2: "into",
    heroTitleAccent: "handy tools",
    heroLead:
      "Side projects built with AI collaboration: the Newsaholic Series (two daily podcasts and a coding newsletter), a YouTube Chrome extension, dual property-management LINE Bots, a free baby contrast card library, and a macOS app in development.",
    heroCtaPrimary: "Browse all 7",
    heroCtaGithub: "GitHub ↗",
    heroCtaLinkedin: "LinkedIn ↗",
    heroCtaEmail: "Email",
    heroSummary: "5 live · 1 private deployment · 1 WIP",
    catalogHeading: "Full project catalog",
    catalogSub: "Filter by series or focus. Select any card for features, stack notes, and FAQ.",
    aboutHeading: "About & approach",
    aboutBio1:
      "I am Sheng-Wen Tseng (ufohead), a software developer in Taipei. These tools grow out of everyday routines and rely on AI-assisted workflows to ship fast and stay durable.",
    aboutBio2:
      "From morning audio news to YouTube triage, community repairs, and parenting printables, I favor lightweight, privacy-first architectures with minimal upkeep.",
    aboutStats: "5 publicly live (3 in Newsaholic Series) · 1 private dual-bot suite · 1 Swift app WIP",
    supportHeading: "Questions or feedback?",
    supportLead:
      "Reach out if you use TubeSummary, want to compare notes on property-management LINE Bots, or are curious about the Newsaholic daily pipeline.",
    supportMailBtn: "Email ufohead@gmail.com",
    supportIssueBtn: "TubeSummary Issues ↗",
    supportGithubBtn: "Visit GitHub ↗",
    supportLinkedinBtn: "Visit LinkedIn ↗",
    footerRight: "Static GitHub Pages · Zero trackers",
    backHome: "← Back to project wall",
    detailFeatures: "Key features",
    detailHighlights: "Recent highlights",
    detailStack: "Stack & platforms",
    detailFaq: "FAQ",
    detailDetailsBtn: "Details",
    detailViewMore: "View details →",
    detailPrev: "← Previous project",
    detailNext: "Next project →",
    detailSeriesMore: "More from Newsaholic Series",
    detailEmptyFilter: "No projects match this category.",
    detailNoticePrivate: "Source code is hosted in a private repository. Only confirmed architecture and workflows are listed here.",
    tubeSpecs: ["Utility 9/10", "Fun 6/10", "8 AI APIs / Keyless", "Grid View 2.0"],
    babyCardsSpecs: ["168 Original", "14 Themes", "PNG / SVG / PDF", "CC0 Free"],
    linebotResidentLabel: "Resident",
    linebotResidentText: "Repair tickets, deduplicated suggestions, live gate bus arrivals",
    linebotAdminLabel: "Admin",
    linebotAdminText: "Automated meeting/inspection logs & notices, responsibility-split repairs, and direct resident messaging",
    listenShort: "Listen ↗",
    readShort: "Read ↗",
    subscribeShort: "Subscribe ↗",
    seriesLabelListen: "Podcast",
    seriesLabelRead: "Newsletter",
  },
};

export const STATUS_META = {
  live: {
    zh: "已上線",
    en: "Live",
    className: "status-live",
  },
  "private-prod": {
    zh: "私有部署",
    en: "Private Live",
    className: "status-private-prod",
  },
  wip: {
    zh: "開發中",
    en: "WIP",
    className: "status-wip",
  },
};

export const CATEGORIES = [
  { id: "all", zh: "全部", en: "All" },
  { id: "news-maniac", zh: "新聞狂系列", en: "Newsaholic" },
  { id: "tools", zh: "工具與 App", en: "Tools & Apps" },
  { id: "automation", zh: "物業自動化", en: "Automation" },
];

export const PROJECTS = [
  {
    id: "tubesummary",
    category: "tools",
    seriesId: null,
    status: "live",
    icon: "assets/icons/tubesummary.png",
    name: { zh: "TubeSummary", en: "TubeSummary" },
    shortName: { zh: "TubeSummary", en: "TubeSummary" },
    subtitle: {
      zh: "Chrome 擴充功能 · YouTube 影片 AI 摘要",
      en: "Chrome Extension · YouTube AI summaries",
    },
    stickerBadge: tubeStats.versionBadge,
    description: {
      zh: "滑鼠移到 YouTube 縮圖，3 秒判斷值不值得點開。零後端、零訂閱費的 Manifest V3 擴充功能，支援 8 家 AI 供應商、免 Key 網頁 AI 橋接、無字幕倍速轉錄與 Grid View 2.0 多格觀看牆。",
      en: "Hover any YouTube thumbnail to decide in 3 seconds if a video is worth watching. A zero-backend Manifest V3 extension supporting 8 AI providers, keyless web AI bridge, accelerated ASR transcription, and Grid View 2.0.",
    },
    bullets: {
      zh: [
        "支援 8 家 AI API 供應商、OpenRouter OAuth 2.0 PKCE 一鍵登入、本機 Ollama 與免 API Key 網頁 AI 橋接",
        "縮圖懸停即時串流摘要、0–10 實用／娛樂雙評分與標題黨警示，播放頁含章節時間軸與 4 輪追問 Q&A",
        "內建零 AI API 消耗的 Grid View 2.0 多格觀看牆（1×2 至 4×4），完整支援繁中、簡中、英文與日文",
      ],
      en: [
        "Supports 8 AI API providers, OpenRouter OAuth 2.0 PKCE login, local Ollama, and a keyless web AI bridge",
        "Hover thumbnail streaming summaries, 0–10 utility/entertainment scores, clickbait alerts, chapter timelines, and 4-turn Q&A",
        "Includes zero-API Grid View 2.0 multi-player wall (1×2 to 4×4) with 4 local UI languages",
      ],
    },
    platformTags: {
      zh: ["Chrome MV3", "BYOK / 免 Key", "4 語系"],
      en: ["Chrome MV3", "BYOK / Keyless", "4 Locales"],
    },
    links: [
      {
        label: { zh: "Chrome 線上商店", en: "Chrome Web Store" },
        url: "https://chromewebstore.google.com/detail/tubesummary-%E2%80%94-youtube-%E5%BD%B1%E7%89%87/oahngdbfgifgcjpfaoekcjfkcaeimjoh?hl=zh-TW&utm_source=ext_sidebar",
        primary: true,
      },
      {
        label: { zh: "支援與隱私權", en: "Support & Privacy" },
        url: "https://github.com/ufohead/tubeSummary-support",
        primary: false,
      },
    ],
    features: {
      zh: [
        {
          title: "多供應商與免 Key 上手",
          body: "自由切換 MiniMax、OpenAI、Gemini、Claude、OpenRouter、DeepSeek、Groq 與本機 Ollama，也可直接透過網頁 AI 橋接免填金鑰。",
        },
        {
          title: "播放頁深度整理與 ASR",
          body: "提供官方章節時間軸、業配跳過按鈕、提及產品與店家捷徑、4 輪追問 Q&A，無字幕影片支援 1x/2x/3x 倍速音軌轉錄。",
        },
        {
          title: "本機摘要庫與 Grid View 2.0",
          body: "歷史摘要支援搜尋、釘選、頻道 Digest 與 Markdown/JSON 匯出；多格觀看牆支援拖曳換位、單格放大與輪巡。",
        },
      ],
      en: [
        {
          title: "Multi-provider & keyless bridge",
          body: "Switch among MiniMax, OpenAI, Gemini, Claude, OpenRouter, DeepSeek, Groq, and local Ollama, or copy prompts to web AI chats with zero API key.",
        },
        {
          title: "Deep watch-page panel & ASR",
          body: "Generates chapter timelines, sponsor skips, mentioned place shortcuts, 4-turn Q&A, and 1x/2x/3x audio transcription when captions are missing.",
        },
        {
          title: "Local library & Grid View 2.0",
          body: "Search, pin, export Markdown/JSON, or run channel digests locally. Multi-player walls support drag-swap, zoom focus, and patrol mode.",
        },
      ],
    },
    highlights: {
      zh: [
        formatTubeSummaryHighlightZh(tubeStats),
        "零建置步驟、零第三方套件、所有摘要快取與 API 金鑰皆只儲存在使用者瀏覽器本機。",
        "提供獨立公開支援庫 tubeSummary-support，完整列出權限用途與隱私權政策。",
      ],
      en: [
        formatTubeSummaryHighlightEn(tubeStats),
        "Zero build step, zero third-party bundles; all caches and keys stay strictly in local browser storage.",
        "Public support repository tubeSummary-support documents permissions and privacy policy.",
      ],
    },
    stack: ["Chrome Manifest V3", "Vanilla JavaScript", "OAuth 2.0 PKCE", "Ollama", "Whisper ASR", "4-Locale i18n"],
    faq: {
      zh: [
        {
          q: "需要付訂閱月費或註冊帳號嗎？",
          a: "不用。TubeSummary 沒有開發者後端與帳號系統，可填入自己的 AI API Key、連接本機 Ollama，或直接用免 Key 網頁 AI 橋接。",
        },
        {
          q: "資料會被上傳到開發者伺服器嗎？",
          a: "不會。所有快取、逐字稿、統計與設定都只儲存在本機瀏覽器的 chrome.storage，沒有追蹤碼或廣告。",
        },
        {
          q: "Grid View 多格觀看會消耗 AI 額度嗎？",
          a: "不會。Grid View 與 AI 摘要完全解耦，零 AI API 消耗。",
        },
      ],
      en: [
        {
          q: "Does it require a subscription or account?",
          a: "No. There is no developer backend or account system. Use your own API key, local Ollama, or the keyless web AI bridge.",
        },
        {
          q: "Are browsing history or summaries sent to the developer?",
          a: "No. All settings, caches, and transcripts live solely in your browser's chrome.storage with zero tracking or ads.",
        },
        {
          q: "Does Grid View consume AI quota?",
          a: "No. Grid View 2.0 is decoupled from AI summarization and uses zero API calls.",
        },
      ],
    },
  },
  {
    id: "property-linebot",
    category: "automation",
    seriesId: null,
    status: "private-prod",
    icon: "assets/icons/linebot.png",
    name: {
      zh: "物業管理用 LINE Bot",
      en: "Property Mgmt LINE Bots",
    },
    shortName: { zh: "物業雙 Bot", en: "LINE Bots" },
    subtitle: {
      zh: "雙 Bot 協作 · 住戶服務與管理中心建檔",
      en: "Dual Bots · Resident services & admin filing",
    },
    stickerBadge: "DUAL BOT",
    description: {
      zh: "針對社區物業日常打造兩套協作 LINE Bot。住戶端處理報修、社區建議（防頻繁與去重）及公車動態查詢；管理中心端整合會議/會勘紀錄與公告自動化、分責修繕處理系統與住戶私訊系統。",
      en: "Two cooperating LINE Bots built for residential property operations. The resident bot handles repairs, deduplicated suggestions, and live bus lookups; the internal admin bot provides automated meeting/inspection logs & notices, responsibility-split repair handling, and direct resident messaging.",
    },
    bullets: {
      zh: [
        "住戶端 Bot（community-linebot）：線上報修、社區建議回報，並內建防頻繁送出與重複內容去重機制",
        "即時生活查詢：整合社區周邊公車動態查詢，住戶在 LINE 內就能直接看進站資訊",
        "管理中心端 Bot（community-linebot-internal）：會議/會勘紀錄與公告自動化、分責修繕處理系統、住戶私訊系統",
      ],
      en: [
        "Resident bot (community-linebot): repair tickets, suggestion intake with rate-limiting and deduplication",
        "Everyday transit info: live bus arrival lookup right inside LINE",
        "Admin center bot (community-linebot-internal): automated meeting/inspection logs & notices, responsibility-split repairs, and direct resident messaging",
      ],
    },
    platformTags: {
      zh: ["LINE Messaging API", "GAS", "Gemini API"],
      en: ["LINE Messaging API", "GAS", "Gemini API"],
    },
    links: [
      {
        label: { zh: "寫信交流導入經驗", en: "Email about this setup" },
        url: "mailto:ufohead@gmail.com?subject=%E7%89%A9%E6%A5%AD%E7%AE%A1%E7%90%86%20LINE%20Bot%20%E4%BA%A4%E6%B5%81",
        primary: true,
      },
    ],
    features: {
      zh: [
        {
          title: "住戶端報修與去重",
          body: "住戶透過 LINE 即可送出報修單與社區意見，系統內建防頻繁送出與去重機制，降低管理中心重複整理負擔。",
        },
        {
          title: "住戶端公車動態查詢",
          body: "把社區高頻使用的交通查詢直接整合在同一個對話介面，減少切換不同 App 的摩擦。",
        },
        {
          title: "管理中心自動化與私訊",
          body: "整合會議/會勘紀錄與公告自動化、分責修繕處理系統與住戶私訊系統，串接 Google Apps Script 與 Gemini API。",
        },
      ],
      en: [
        {
          title: "Resident bot repairs & dedup",
          body: "Residents submit repair issues and community suggestions in LINE, protected by anti-spam throttling and duplicate filtering.",
        },
        {
          title: "Resident bot live bus status",
          body: "Combines frequent local transit lookups into the same resident chat interface so neighbors check buses in seconds.",
        },
        {
          title: "Admin automation & messaging",
          body: "Combines automated meeting/inspection logs & notices, responsibility-split repair routing, and direct resident messaging via Apps Script and Gemini API.",
        },
      ],
    },
    highlights: {
      zh: [
        "採雙儲存庫分工：住戶端（community-linebot）與內部管理端（community-linebot-internal）權限隔離。",
        "全程依托 LINE 與 Google 全家桶免維護雲端架構，符合社區管委會低成本營運需求。",
        "此系統涉及社區內部資料，原始碼維持私有儲存庫管理。",
      ],
      en: [
        "Split into two isolated repos: resident-facing (community-linebot) and internal staff (community-linebot-internal).",
        "Runs on LINE plus Google Workspace / Apps Script to keep ongoing hosting costs and upkeep low.",
        "Kept private because the workflow handles internal community operations.",
      ],
    },
    stack: ["JavaScript", "LINE Messaging API", "Google Apps Script", "Gemini API", "Google Workspace"],
    faq: {
      zh: [
        {
          q: "為什麼要拆成住戶與管理中心兩個 Bot？",
          a: "住戶對話強調操作簡單與防洗版；管理中心則需要處理會議與廠商會勘的結構化歸檔，拆開能明確隔離權限與資料流。",
        },
        {
          q: "有公開原始碼可以部署嗎？",
          a: "目前兩組儲存庫都是私有狀態，若你也有社區物業自動化需求，歡迎直接來信交流設計細節。",
        },
      ],
      en: [
        {
          q: "Why split resident and admin workflows into two bots?",
          a: "Resident chats prioritize simplicity and spam protection, while staff workflows handle structured filing. Separating them isolates access and data flows.",
        },
        {
          q: "Is the source code public?",
          a: "Both repositories are currently private. Feel free to email if you want to discuss the architecture.",
        },
      ],
    },
  },
  {
    id: "ai-taiwan-daily",
    category: "news-maniac",
    seriesId: "news-maniac",
    status: "live",
    icon: "assets/icons/taiwan-daily.png",
    name: { zh: "AI台灣日報", en: "AI Taiwan Daily" },
    shortName: { zh: "AI台灣日報", en: "Taiwan Daily" },
    subtitle: {
      zh: `每日台灣新聞 Podcast · 共 ${twStats.episodeCount} 集`,
      en: `Daily Taiwan News Podcast · ${twStats.episodeCount} eps`,
    },
    stickerBadge: twStats.latestBadge,
    shortDigest: {
      zh: `${twStats.latestBadge} · ${twStats.latestShortTopic}`,
      en: `${twStats.latestBadge} · ${twStats.latestShortTopic}`,
    },
    description: {
      zh: `為忙碌通勤族準備的台灣每日新聞 Podcast。用 AI 整理政治、經濟、社會、科技與生活頭條，濃縮成約 7–13 分鐘好懂重點，目前已累計 ${twStats.episodeCount} 集（最新 ${twStats.latestBadge}），持續於 SoundOn 與 Apple Podcasts 日更。`,
      en: `A daily Taiwan news podcast built for busy commutes. AI condenses major politics, economy, tech, society, and lifestyle stories into concise audio briefings (${twStats.episodeCount} episodes, latest ${twStats.latestBadge}).`,
    },
    bullets: {
      zh: [
        "涵蓋政治、經濟、社會、科技與生活時事，每天濃縮成清楚好懂的音訊摘要",
        `2025–2026 穩定日更，SoundOn RSS 累計 ${twStats.episodeCount} 集（最新 ${twStats.latestBadge}）`,
        "SoundOn 託管並同步上架 Apple Podcasts，節目清楚揭露 AI 生成與來源查證提醒",
      ],
      en: [
        "Covers politics, economy, society, tech, and daily affairs in concise audio summaries",
        `Publishing daily across 2025–2026 with ${twStats.episodeCount} episodes on SoundOn RSS (latest ${twStats.latestBadge})`,
        "Hosted on SoundOn and syndicated to Apple Podcasts with clear AI-generation disclosure",
      ],
    },
    platformTags: {
      zh: ["Apple Podcasts", "SoundOn", "日更"],
      en: ["Apple Podcasts", "SoundOn", "Daily"],
    },
    links: [
      {
        label: { zh: "Apple Podcasts", en: "Apple Podcasts" },
        url: "https://podcasts.apple.com/fr/podcast/ai%E5%8F%B0%E7%81%A3%E6%97%A5%E5%A0%B1/id1861228228",
        primary: true,
      },
      {
        label: { zh: "SoundOn 播放頁", en: "Listen on SoundOn" },
        url: "https://player.soundon.fm/p/83d0746b-a43b-4602-944a-2ffce9bdc70e",
        primary: false,
      },
    ],
    features: {
      zh: [
        {
          title: "零滑手機晨間資訊流",
          body: "通勤、運動、做家事時用聽的就能掌握當天台灣頭條、重要政策與產業動態。",
        },
        {
          title: "固定 8–13 分鐘節奏",
          body: "精簡重點不拖泥帶水，降低每日追蹤新聞的時間成本。",
        },
        {
          title: "透明的 AI 內容聲明",
          body: "版權欄明確說明新聞總結源自公開搜尋與主流媒體報導，僅供評論與彙整並提醒查證原始來源。",
        },
      ],
      en: [
        {
          title: "Hands-free daily briefing",
          body: "Stay on top of Taiwan headlines, policy updates, and tech news while commuting or exercising.",
        },
        {
          title: "Consistent 8–13 min format",
          body: "Condensed into a crisp listening length so catching up never drags on.",
        },
        {
          title: "Transparent AI disclosure",
          body: "Explicitly states summaries are AI-generated from public reporting and encourages verifying against original sources.",
        },
      ],
    },
    highlights: {
      zh: twStats.recentEpisodes.map(formatPodcastEpisodeZh),
      en: twStats.recentEpisodes.map(formatPodcastEpisodeEn),
    },
    stack: ["AI News Summarization", "Google Search Public Sources", "TTS Audio Pipeline", "SoundOn", "Apple Podcasts"],
    faq: {
      zh: [
        {
          q: "節目內容的來源是什麼？",
          a: "來源為 Google 搜尋公開資訊與主流媒體報導，經 AI 整理為語音摘要，僅供報導與評論參考，建議聽眾仍以原始新聞查證事實。",
        },
        {
          q: "在哪裡可以訂閱？",
          a: "可直接在 Apple Podcasts 或 SoundOn 搜尋「AI台灣日報」（新聞狂系列）免費訂閱收聽。",
        },
      ],
      en: [
        {
          q: "Where do the news summaries come from?",
          a: "Publicly available reporting found via Google Search, summarized by AI for briefing and commentary. Listeners should verify facts against original outlets.",
        },
        {
          q: "Where can I listen?",
          a: "Available free on Apple Podcasts and SoundOn under the Newsaholic Series.",
        },
      ],
    },
  },
  {
    id: "ai-finance-daily",
    category: "news-maniac",
    seriesId: "news-maniac",
    status: "live",
    icon: "assets/icons/finance-daily.png",
    name: { zh: "AI財經日報", en: "AI Finance Daily" },
    shortName: { zh: "AI財經日報", en: "Finance Daily" },
    subtitle: {
      zh: `每日台股與總經 Podcast · 共 ${finStats.episodeCount} 集`,
      en: `Daily Finance Podcast · ${finStats.episodeCount} eps`,
    },
    stickerBadge: finStats.latestBadge,
    shortDigest: {
      zh: `${finStats.latestBadge} · ${finStats.latestShortTopic}`,
      en: `${finStats.latestBadge} · ${finStats.latestShortTopic}`,
    },
    description: {
      zh: `聚焦台股盤前要聞、景氣燈號、外資買賣超、ETF 動態與國際科技／總經財經的每日 Podcast。每集約 7–12 分鐘，於 2026 年持續日更，目前已累計 ${finStats.episodeCount} 集（最新 ${finStats.latestBadge}）。`,
      en: `A focused daily finance podcast tracking Taiwan pre-market briefs, business cycle indicators, foreign fund flows, ETFs, and global macro/tech trends (${finStats.episodeCount} episodes, latest ${finStats.latestBadge}).`,
    },
    bullets: {
      zh: [
        "鎖定台股盤前要聞、外資買賣超、ETF 調整與半導體／AI 供應鏈焦點",
        `2026 年持續日更，SoundOn RSS 累計 ${finStats.episodeCount} 集（最新 ${finStats.latestBadge}）`,
        "由 SoundOn 託管同步 Apple Podcasts，標示 AI 生成並提醒投資人對照原始來源",
      ],
      en: [
        "Focuses on Taiwan pre-market briefs, foreign flows, ETF changes, and semiconductor/AI supply chains",
        `Daily updates throughout 2026 with ${finStats.episodeCount} episodes on SoundOn RSS (latest ${finStats.latestBadge})`,
        "Hosted on SoundOn and Apple Podcasts with explicit AI-generation disclosure",
      ],
    },
    platformTags: {
      zh: ["Apple Podcasts", "SoundOn", "財經晨報"],
      en: ["Apple Podcasts", "SoundOn", "Markets"],
    },
    links: [
      {
        label: { zh: "Apple Podcasts", en: "Apple Podcasts" },
        url: "https://podcasts.apple.com/tw/podcast/ai%E8%B2%A1%E7%B6%93%E6%97%A5%E5%A0%B1/id6812955761",
        primary: true,
      },
      {
        label: { zh: "SoundOn 播放頁", en: "Listen on SoundOn" },
        url: "https://player.soundon.fm/p/6c82493f-0c52-4aca-a0b5-a79e90033615",
        primary: false,
      },
    ],
    features: {
      zh: [
        {
          title: "盤前快速掃描",
          body: "把隔夜美股、台股盤前重點與外資動向濃縮在 10 分鐘內，開盤前就能聽完。",
        },
        {
          title: "台股與總經並重",
          body: "除了指數漲跌與 ETF 換血，也追蹤景氣燈號、貿易休戰與晶片出口法規變化。",
        },
        {
          title: "資訊查證立場清楚",
          body: "明確告知內容由 AI 彙整公開報導生成，僅供報導與評論參考，不構成投資建議。",
        },
      ],
      en: [
        {
          title: "Fast pre-market scan",
          body: "Condenses overnight tech moves, Taiwan pre-market notes, and foreign flows into ~10 minutes.",
        },
        {
          title: "Local & macro balance",
          body: "Covers Taiwan indices, ETF rebalancing, cycle indicators, and global trade or chip policies.",
        },
        {
          title: "Clear sourcing notice",
          body: "States clearly that episodes are AI-generated from public reports for news commentary, not investment advice.",
        },
      ],
    },
    highlights: {
      zh: finStats.recentEpisodes.map(formatPodcastEpisodeZh),
      en: finStats.recentEpisodes.map(formatPodcastEpisodeEn),
    },
    stack: ["AI Finance Briefing", "Google Search Public Sources", "TTS Audio Pipeline", "SoundOn", "Apple Podcasts"],
    faq: {
      zh: [
        {
          q: "和《AI台灣日報》有什麼不同？",
          a: "《AI台灣日報》涵蓋台灣政治、社會、科技與生活綜合新聞；《AI財經日報》則專注台股盤前、總經指標、外資動態與產業財經。",
        },
        {
          q: "是否提供投資建議？",
          a: "否。本節目僅以 AI 整理公開財經新聞供快速收聽與評論參考，實際資訊與投資決策請查證原始來源。",
        },
      ],
      en: [
        {
          q: "How does it differ from AI Taiwan Daily?",
          a: "AI Taiwan Daily covers general Taiwan news across politics, society, tech, and life, whereas AI Finance Daily focuses specifically on equities, macro data, and market flows.",
        },
        {
          q: "Is this investment advice?",
          a: "No. Episodes only summarize public financial reporting for quick listening and commentary.",
        },
      ],
    },
  },
  {
    id: "ai-x-digest",
    category: "news-maniac",
    seriesId: "news-maniac",
    status: "live",
    icon: "assets/icons/ai-x-digest.png",
    name: { zh: "AI X Digest", en: "AI X Digest" },
    shortName: { zh: "AI X Digest", en: "AI X Digest" },
    subtitle: {
      zh: `每日 AI Coding 動態電子報 · ${digestEditionZh}`,
      en: `Daily AI Coding Newsletter · ${digestEditionEn}`,
    },
    stickerBadge: digestStats.editionBadge,
    shortDigest: {
      zh: `${digestStats.latestDateLabel} · ${digestStats.latestShortTopic}`,
      en: `${digestStats.latestDateLabel} · ${digestStats.latestShortTopic}`,
    },
    description: {
      zh: `每天台北時間早上 7 點更新的繁體中文 AI Coding 電子報（最新 ${digestEditionZh}）。整理模型、工具、方法論、資安與業界消息，每則附上 1–5 重要度評分與原始連結，並透過 Buttondown 保存歷史期數。`,
      en: `A Traditional Chinese daily newsletter (${digestEditionEn}) tracking AI coding models, tools, workflows, security, and lab updates at 07:00 Taipei time, complete with 1–5 importance ratings, original links, and Buttondown archives.`,
    },
    bullets: {
      zh: [
        "「今日三件事」編輯總結＋工程視角點評（為什麼重要），快速抓住當天訊號",
        "每則新聞標註 1–5 重要度、分類標籤（資安／模型／工具／大神／政策），並附原始出處",
        "內建舊聞更新追蹤、持續追蹤清單與「今日註記」，提醒數字可靠性與廠商自報限制",
      ],
      en: [
        "Top 3 daily editorial takeaways explaining why each development matters for engineers",
        "1–5 importance ratings, category tags, and direct original source links on every entry",
        "Tracks follow-up updates, ongoing topics, and source-reliability caveats in daily notes",
      ],
    },
    platformTags: {
      zh: ["電子報", "Buttondown", "Web 存檔"],
      en: ["Newsletter", "Buttondown", "Web Archive"],
    },
    links: [
      {
        label: { zh: "開啟網頁版", en: "Open Web Digest" },
        url: "https://gvr458ghvqrmp.space.mcode.io/",
        primary: true,
      },
      {
        label: { zh: "訂閱電子報", en: "Subscribe" },
        url: "https://buttondown.com/ufohead",
        primary: false,
        kind: "subscribe",
      },
      {
        label: { zh: "Buttondown 存檔", en: "Buttondown Archive" },
        url: "https://buttondown.com/ufohead/archive",
        primary: false,
      },
    ],
    features: {
      zh: [
        {
          title: "高訊噪比每日三件事",
          body: "把零散的 AI Coding 動態收斂成三個核心觀察，直接回答「為什麼對工程師重要」。",
        },
        {
          title: "分層整理與舊聞追蹤",
          body: "區分今日新消息、舊聞更新與持續追蹤項目，避免每天重複看到沒有新進展的舊聞。",
        },
        {
          title: "可查證與反炒作註記",
          body: "每則附上原始連結，並在文末加入今日註記，區分廠商自報數據與二手轉述。",
        },
      ],
      en: [
        {
          title: "High-signal Top 3",
          body: "Distills scattered AI coding updates into three core themes with clear engineering takeaways.",
        },
        {
          title: "Layered & follow-up tracking",
          body: "Separates breaking items, follow-up updates, and long-running threads to reduce noise.",
        },
        {
          title: "Verification-first notes",
          body: "Links every item to its source and flags vendor-reported benchmarks or secondhand claims.",
        },
      ],
    },
    highlights: {
      zh: [
        ...(digestStats.webUpdatedLabel
          ? [`網頁版最新為${digestEditionZh}（${digestStats.webUpdatedLabel}），含雙色閱讀主題。`]
          : []),
        ...digestStats.recentIssues.map((issue) => issue.title),
      ],
      en: [
        ...(digestStats.webUpdatedLabel
          ? [`Web edition at ${digestEditionEn} (${digestStats.webUpdatedLabel}) with light/dark toggle.`]
          : []),
        ...digestStats.recentIssues.map((issue) => issue.title),
      ],
    },
    stack: ["Automated Research", "Web Search Curation", "Static Web Edition", "Buttondown", "Daily 07:00 CST"],
    faq: {
      zh: [
        {
          q: "電子報什麼時候寄出？",
          a: "每天早上 7 點（台北時間）寄出當日精選版，完整版與歷史存檔則可在網頁版閱讀。",
        },
        {
          q: "為什麼有些數字會標註廠商自報？",
          a: "AI 模型評測與基準分數常缺乏第三方複測，註記能幫助工程師區分已驗證事實與廠商宣傳。",
        },
      ],
      en: [
        {
          q: "When is it sent?",
          a: "Every morning at 07:00 Asia/Taipei time. Full breakdowns and archives live on the web edition and Buttondown.",
        },
        {
          q: "Why include caveats on reported numbers?",
          a: "Many AI benchmarks are vendor-reported without independent replication. Explicit notes keep editorial judgment transparent.",
        },
      ],
    },
  },
  {
    id: "baby-contrast-cards",
    category: "tools",
    seriesId: null,
    status: "live",
    icon: "assets/icons/baby-contrast-cards.png",
    name: { zh: "黑白卡圖庫", en: "Baby Contrast Cards" },
    shortName: { zh: "黑白卡圖庫", en: "Baby Cards" },
    subtitle: {
      zh: "純靜態網頁 · 168 張原創嬰兒黑白視覺卡",
      en: "Static Web App · 168 original baby contrast cards",
    },
    stickerBadge: "168 CARDS",
    description: {
      zh: "168 張原創高對比嬰兒黑白視覺卡（14 主題 × 12 張），適合 0–6 個月視覺刺激與追視練習。PNG、SVG 與 A4 PDF 免費下載，支援月齡篩選、4/6/9 版列印與瀏覽器端打包 ZIP。",
      en: "168 original high-contrast baby visual cards (14 themes × 12 cards) for 0–6 month visual stimulation. Free PNG, SVG, and A4 PDF downloads with age filters, 4/6/9-up print layouts, and client-side ZIP export.",
    },
    bullets: {
      zh: [
        "14 個主題 × 12 張原創程式化向量圖案，提供 1024×1024 PNG 與對應 SVG 原始檔",
        "依月齡（0–2／2–4／3–6 個月）與主題篩選，支援勾選列印 4／6／9 版與裁切線",
        "純前端離線可用、無追蹤無註冊，全部圖案以 CC0 釋出並提供 30 份 ZIP／A4 PDF 免費下載",
      ],
      en: [
        "14 themes × 12 programmatically generated vector cards in 1024×1024 PNG and SVG",
        "Filter by age (0–2 / 2–4 / 3–6 months) and theme, with custom 4 / 6 / 9-up print sheets",
        "Offline-ready static site with zero tracking or paywalls; CC0 artwork with 30 prebuilt ZIP/PDF bundles",
      ],
    },
    platformTags: {
      zh: ["Web 離線可用", "PNG / SVG / PDF", "CC0 免費"],
      en: ["Offline Web", "PNG / SVG / PDF", "CC0 Free"],
    },
    links: [
      {
        label: { zh: "開啟黑白卡圖庫", en: "Open Web App" },
        url: "https://ufohead.github.io/baby-contrast-cards/",
        primary: true,
      },
      {
        label: { zh: "GitHub 原始碼", en: "GitHub Source" },
        url: "https://github.com/ufohead/baby-contrast-cards",
        primary: false,
      },
    ],
    features: {
      zh: [
        {
          title: "168 張原創程式化圖卡",
          body: "涵蓋幾何圖形、追視線條、動物輪廓、表情臉孔、交通工具、太空世界等 14 個主題，全部以純 SVG 程式繪製。",
        },
        {
          title: "月齡篩選與 4／6／9 版列印",
          body: "可依建議月齡與關鍵字挑選卡片，加入清單後即時預覽 A4／Letter 4、6 或 9 版與裁切線，直接列印或存為 PDF。",
        },
        {
          title: "原生 ZIP 打包與離線可用",
          body: "零框架、零後端、無分析追蹤，「下載篩選結果」於瀏覽器端原生打包 ZIP，也備妥 14 組主題包與 28 頁完整 PDF。",
        },
      ],
      en: [
        {
          title: "168 original vector cards",
          body: "14 themes including geometry, tracking lines, animals, faces, vehicles, and space, drawn programmatically in SVG.",
        },
        {
          title: "Age filters & print builder",
          body: "Pick cards by recommended age or search, add them to a print queue, and preview 4/6/9-up A4 or Letter sheets with crop marks.",
        },
        {
          title: "Client-side ZIP & offline",
          body: "Zero framework, zero backend, and zero analytics. Packages filtered cards into ZIP natively in the browser alongside 30 ready bundles.",
        },
      ],
    },
    highlights: {
      zh: [
        "14 個主題含幾何、追視、動物、表情、生活用品、交通工具、水果、天氣、海洋、農場、太空、數量、花紋與身體部位。",
        "預先打包 14 個主題 ZIP、14 個主題 A4 PDF、完整 A4 PDF（28 頁，3.1 MB）與全站 PNG+SVG ZIP（4.5 MB）。",
        "圖案以 CC0 釋出可自由列印與分享；內容僅供親子互動參考，非醫療器材。",
      ],
      en: [
        "14 themes covering geometry, tracking, animals, faces, everyday items, vehicles, fruit, weather, ocean, farm, space, dots, patterns, and body parts.",
        "Ships 14 theme ZIPs, 14 theme A4 PDFs, a 28-page full A4 PDF (3.1 MB), and a full PNG+SVG archive (4.5 MB).",
        "Released under CC0 for free printing and sharing. For parent-baby interaction only, not a medical device.",
      ],
    },
    stack: ["HTML5 / CSS", "Vanilla JavaScript", "Programmatic SVG", "Client-side ZIP", "Python / Pillow PDF", "CC0"],
    faq: {
      zh: [
        {
          q: "真的全部免費且免註冊嗎？",
          a: "是。所有 168 張 PNG、SVG 與 A4／Letter 列印 PDF 皆完全免費下載，無付費牆也無須註冊帳號，圖案採 CC0 釋出。",
        },
        {
          q: "可以直接用家用印表機列印嗎？",
          a: "可以。除了現成下載的 28 頁完整 A4 PDF，也可在網站上勾選喜歡的卡片，切換 4／6／9 版與裁切線後直接列印。",
        },
      ],
      en: [
        {
          q: "Is everything really free with no sign-up?",
          a: "Yes. All 168 PNG, SVG, and printable A4/Letter PDF assets are free with no paywall or account required, released under CC0.",
        },
        {
          q: "Can I print them on a home printer?",
          a: "Yes. Download the ready-made 28-page A4 PDF or select specific cards on the site and print 4/6/9-up layouts with crop marks.",
        },
      ],
    },
  },
  {
    id: "podcast-sync",
    category: "tools",
    seriesId: null,
    status: "wip",
    icon: "assets/icons/podcastsync.png",
    name: { zh: "PodcastSync", en: "PodcastSync" },
    shortName: { zh: "PodcastSync", en: "PodcastSync" },
    subtitle: {
      zh: "macOS 原生 App（Swift · 開發中）",
      en: "Native macOS App (Swift · WIP)",
    },
    stickerBadge: "WIP",
    description: {
      zh: "使用 Swift 開發中的 macOS 原生應用程式，可將 Podcast 節目同步到 Shokz 游泳用耳機離線收聽。目前仍在開發階段，GitHub 儲存庫暫為私有狀態。",
      en: "A native macOS app written in Swift under development that syncs Podcast episodes to Shokz swimming headphones for offline listening. The repository is currently private while in progress.",
    },
    bullets: {
      zh: [
        "支援將 Podcast 節目同步至 Shokz 游泳用耳機，方便運動與游泳時離線收聽",
        "macOS 原生介面與 Swift 開發，聚焦輕量、本機優先的桌面工作流",
        "目前儲存庫為私有（ufohead/PodcastSync），待版本穩定後陸續整理公開進度",
      ],
      en: [
        "Syncs Podcast episodes to Shokz swimming headphones for offline listening during workouts",
        "Built natively for macOS in Swift with a focus on lightweight desktop ergonomics",
        "Currently tracked in a private repo (ufohead/PodcastSync) while core features mature",
      ],
    },
    platformTags: {
      zh: ["macOS", "Swift", "Shokz", "開發中"],
      en: ["macOS", "Swift", "Shokz", "WIP"],
    },
    links: [
      {
        label: { zh: "GitHub 儲存庫", en: "GitHub Repo" },
        url: "https://github.com/ufohead/PodcastSync",
        primary: true,
      },
    ],
    features: {
      zh: [
        {
          title: "同步至 Shokz 游泳耳機",
          body: "把日常追蹤的 Podcast 節目快速同步到 Shokz 游泳用耳機，免帶手機也能離線收聽。",
        },
        {
          title: "原生 Swift 開發",
          body: "採用 Apple 平台原生語言 Swift 打造 macOS 應用，追求低資源佔用與系統一致操作感。",
        },
        {
          title: "迭代開發中",
          body: "目前仍在早期開發與打磨階段，完成里程碑後會再更新畫面與公開說明。",
        },
      ],
      en: [
        {
          title: "Sync to Shokz headphones",
          body: "Transfers followed Podcast episodes to Shokz swimming headphones for phone-free offline listening.",
        },
        {
          title: "Native Swift build",
          body: "Written in Swift for macOS to keep resource usage low and controls native.",
        },
        {
          title: "Active iteration",
          body: "Still in active development; screenshots and release notes will be added as milestones land.",
        },
      ],
    },
    highlights: {
      zh: [
        "GitHub 儲存庫語言為 Swift，最近更新於 2026 年 9 月 27 日。",
        "目前尚未對外釋出安裝檔，本頁只記錄已確認狀態，不預先編造未實作功能。",
      ],
      en: [
        "Repository language is Swift, last updated September 27, 2026.",
        "No public binary released yet. Only confirmed status is listed here.",
      ],
    },
    stack: ["macOS", "Swift"],
    faq: {
      zh: [
        {
          q: "現在可以下載使用嗎？",
          a: "還不行。PodcastSync 目前仍在開發中且儲存庫為私有，完成可公開測試的版本後會在這個頁面更新連結。",
        },
      ],
      en: [
        {
          q: "Can I download it yet?",
          a: "Not yet. PodcastSync is still under development in a private repo. Links will appear here once a public build is ready.",
        },
      ],
    },
  },
];

export const CAPABILITIES = [
  {
    title: { zh: "新聞狂每日管線", en: "Daily Briefing Pipelines" },
    body: {
      zh: "把時事、台股與 AI Coding 動態整理成可查證的 Podcast 與電子報。",
      en: "Turns news, markets, and AI coding updates into sourced podcasts and newsletters.",
    },
  },
  {
    title: { zh: "瀏覽器與桌面工具", en: "Browser & Desktop Tools" },
    body: {
      zh: "零後端 Chrome MV3 擴充功能與原生 Swift macOS 開發，重視本機隱私。",
      en: "Zero-backend Chrome MV3 extensions and native Swift macOS apps built for privacy.",
    },
  },
  {
    title: { zh: "社區自動化 LINE Bot", en: "Community LINE Bots" },
    body: {
      zh: "整合住戶服務與管理中心建檔，搭配 Apps Script 與 Gemini API 減輕負擔。",
      en: "Resident ticketing and admin filing powered by Apps Script and Gemini API.",
    },
  },
  {
    title: { zh: "隱私優先與低維護", en: "Low-Upkeep Architecture" },
    body: {
      zh: "偏好 BYOK、本機儲存、純靜態網站與透明揭露 AI 邊界，讓專案跑得長久。",
      en: "Favors BYOK, local storage, static hosting, and clear AI disclosures.",
    },
  },
];
