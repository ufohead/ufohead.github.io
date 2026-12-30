const TAIPEI_DATE_FMT = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const TAIPEI_MD_FMT = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Taipei",
  month: "2-digit",
  day: "2-digit",
});

export function stripCdata(raw = "") {
  const s = String(raw).trim();
  const match = s.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return match ? match[1].trim() : s;
}

export function decodeXmlEntities(raw = "") {
  return String(raw)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, "&");
}

function readTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`, "i");
  const match = block.match(re);
  if (!match) return "";
  return decodeXmlEntities(stripCdata(match[1])).trim();
}

function toIsoUtc(rawDate) {
  if (!rawDate) return null;
  const ts = Date.parse(rawDate);
  if (!Number.isFinite(ts)) return null;
  return new Date(ts).toISOString();
}

export function formatTaipeiDate(isoString) {
  const ts = Date.parse(isoString);
  if (!Number.isFinite(ts)) return null;
  return TAIPEI_DATE_FMT.format(new Date(ts));
}

function formatTaipeiMonthDay(isoString) {
  const ts = Date.parse(isoString);
  if (!Number.isFinite(ts)) return null;
  return TAIPEI_MD_FMT.format(new Date(ts));
}

export function parseDurationMinutes(raw) {
  if (raw === null || raw === undefined) return null;
  const s = String(raw).trim();
  if (!s) return null;

  let seconds = NaN;
  if (/^\d+$/.test(s)) {
    seconds = Number(s);
  } else if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(s)) {
    const parts = s.split(":").map(Number);
    seconds =
      parts.length === 3
        ? parts[0] * 3600 + parts[1] * 60 + parts[2]
        : parts[0] * 60 + parts[1];
  }

  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  return Math.max(1, Math.round(seconds / 60));
}

export function extractShortTopic(title, kind) {
  const clean = String(title ?? "").replace(/\s+/g, " ").trim();
  if (!clean) return "";

  if (kind === "podcast") {
    const bracket = clean.match(/\[([^\]]+)\]/);
    if (bracket && bracket[1].trim()) return bracket[1].trim();
    const stripped = clean
      .replace(/^.*?\bEP\s*\d+\s*[-–—:：|｜]?\s*/i, "")
      .trim();
    return stripped || clean;
  }

  if (kind === "newsletter") {
    const split = clean.split(/[｜|]/);
    if (split.length > 1) {
      return split.slice(1).join("｜").trim();
    }
    return clean.replace(/^AI\s*X\s*Digest\s*\d{1,2}\/\d{1,2}\s*/i, "").trim() || clean;
  }

  return clean;
}

export function parseSoundOnRss(xml) {
  const items = [...String(xml ?? "").matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  if (items.length === 0) {
    throw new Error("SoundOn RSS contains zero <item> entries");
  }

  const parsedItems = items.slice(0, 3).map((m) => {
    const block = m[1];
    const title = readTag(block, "title");
    const publishedAt = toIsoUtc(readTag(block, "pubDate"));
    const durationMinutes = parseDurationMinutes(readTag(block, "itunes:duration"));
    return { title, publishedAt, durationMinutes };
  });

  const latest = parsedItems[0];
  if (!latest.title) {
    throw new Error("SoundOn RSS latest <item> is missing <title>");
  }

  const epMatch = latest.title.match(/\bEP\s*(\d+)\b/i);
  const latestNumber = epMatch ? Number(epMatch[1]) : items.length;

  return {
    episodeCount: items.length,
    latestNumber,
    latestBadge: `EP${latestNumber}`,
    latestTitle: latest.title,
    latestShortTopic: extractShortTopic(latest.title, "podcast"),
    latestPublishedAt: latest.publishedAt,
    latestDurationMinutes: latest.durationMinutes,
    recentEpisodes: parsedItems.filter((item) => item.title),
  };
}

export function parseButtondownRss(xml) {
  const items = [...String(xml ?? "").matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  if (items.length === 0) {
    throw new Error("Buttondown RSS contains zero <item> entries");
  }

  const parsedItems = items.slice(0, 3).map((m) => {
    const block = m[1];
    const title = readTag(block, "title");
    const publishedAt = toIsoUtc(readTag(block, "pubDate"));
    return { title, publishedAt };
  });

  const latest = parsedItems[0];
  if (!latest.title) {
    throw new Error("Buttondown RSS latest <item> is missing <title>");
  }

  const mdMatch = latest.title.match(/\b(\d{1,2}\/\d{1,2})\b/);
  const latestDateLabel = mdMatch
    ? mdMatch[1]
    : latest.publishedAt
      ? formatTaipeiMonthDay(latest.publishedAt)
      : "";

  return {
    latestTitle: latest.title,
    latestDateLabel,
    latestShortTopic: extractShortTopic(latest.title, "newsletter"),
    latestPublishedAt: latest.publishedAt,
    recentIssues: parsedItems.filter((item) => item.title),
  };
}

export function parseDigestWebHtml(html) {
  const text = String(html ?? "");
  const edMatch = text.match(/第\s*(\d+)\s*版/);
  const badgeMatch = text.match(/class="date-badge"[^>]*>([^<]+)</i);
  const editionNumber = edMatch ? Number(edMatch[1]) : null;
  const webUpdatedLabel = badgeMatch ? decodeXmlEntities(badgeMatch[1]).trim() : null;
  return {
    editionNumber: Number.isFinite(editionNumber) && editionNumber > 0 ? editionNumber : null,
    webUpdatedLabel: webUpdatedLabel || null,
  };
}

function isValidPodcast(entry) {
  return Boolean(entry && Number.isInteger(entry.episodeCount) && entry.episodeCount > 0 && entry.latestTitle);
}

function isValidDigest(entry) {
  return Boolean(entry && entry.latestTitle);
}

export function mergeNewsStats(prev, fetched) {
  const warnings = [];
  const prevShows = prev?.shows ?? {};
  const result = {};

  for (const id of ["ai-taiwan-daily", "ai-finance-daily"]) {
    const nextEntry = fetched?.[id] ?? null;
    if (isValidPodcast(nextEntry)) {
      result[id] = nextEntry;
    } else if (isValidPodcast(prevShows[id])) {
      warnings.push(`Preserved previous stats for ${id} (feed unavailable or invalid)`);
      result[id] = prevShows[id];
    } else {
      throw new Error(`No valid data available for ${id}`);
    }
  }

  const nextBd = fetched?.["ai-x-digest-rss"] ?? null;
  const nextWeb = fetched?.["ai-x-digest-web"] ?? null;
  const prevDigest = prevShows["ai-x-digest"] ?? null;

  if (isValidDigest(nextBd)) {
    const editionNumber =
      nextWeb?.editionNumber ?? prevDigest?.editionNumber ?? null;
    const webUpdatedLabel =
      nextWeb?.webUpdatedLabel ?? prevDigest?.webUpdatedLabel ?? null;
    if (!nextWeb?.editionNumber) {
      warnings.push("Digest web HTML missing editionNumber; kept previous edition if available");
    }
    const editionBadge = editionNumber
      ? `ISSUE ${editionNumber}`
      : nextBd.latestDateLabel || "LATEST";
    result["ai-x-digest"] = {
      editionNumber,
      editionBadge,
      webUpdatedLabel,
      latestTitle: nextBd.latestTitle,
      latestDateLabel: nextBd.latestDateLabel,
      latestShortTopic: nextBd.latestShortTopic,
      latestPublishedAt: nextBd.latestPublishedAt,
      recentIssues: nextBd.recentIssues,
    };
  } else if (isValidDigest(prevDigest)) {
    warnings.push("Preserved previous stats for ai-x-digest (Buttondown RSS unavailable or invalid)");
    const editionNumber = nextWeb?.editionNumber ?? prevDigest.editionNumber ?? null;
    const webUpdatedLabel = nextWeb?.webUpdatedLabel ?? prevDigest.webUpdatedLabel ?? null;
    result["ai-x-digest"] = {
      ...prevDigest,
      editionNumber,
      editionBadge: editionNumber
        ? `ISSUE ${editionNumber}`
        : prevDigest.latestDateLabel || "LATEST",
      webUpdatedLabel,
    };
  } else {
    throw new Error("No valid data available for ai-x-digest");
  }

  const timestamps = Object.values(result)
    .map((entry) => Date.parse(entry.latestPublishedAt || ""))
    .filter((ts) => Number.isFinite(ts));
  const latestIso =
    timestamps.length > 0
      ? new Date(Math.max(...timestamps)).toISOString()
      : prev?.updatedAt
        ? `${prev.updatedAt}T00:00:00.000Z`
        : null;
  const updatedAt = latestIso ? formatTaipeiDate(latestIso) : prev?.updatedAt ?? "2026-12-30";

  return {
    stats: {
      updatedAt,
      shows: result,
    },
    warnings,
  };
}

export function formatNewsStatsModule(stats) {
  return `// Auto-generated by scripts/update-news-stats.mjs — do not edit manually.\nexport const NEWS_STATS = ${JSON.stringify(stats, null, 2)};\n`;
}
