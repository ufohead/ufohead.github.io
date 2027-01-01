import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  parseSoundOnRss,
  parseButtondownRss,
  parseDigestWebHtml,
  parseChromeCrxUpdateXml,
  parseChromeWebStoreHtml,
  mergeNewsStats,
  formatNewsStatsModule,
} from "./lib/news-parsers.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(REPO_ROOT, "data/news-stats.js");
const TMP_PATH = path.join(REPO_ROOT, "data/.news-stats.js.tmp");

const FEEDS = {
  "ai-taiwan-daily": {
    url: "https://feeds.soundon.fm/podcasts/83d0746b-a43b-4602-944a-2ffce9bdc70e.xml",
    parse: parseSoundOnRss,
    required: true,
  },
  "ai-finance-daily": {
    url: "https://feeds.soundon.fm/podcasts/6c82493f-0c52-4aca-a0b5-a79e90033615.xml",
    parse: parseSoundOnRss,
    required: true,
  },
  "ai-x-digest-rss": {
    url: "https://buttondown.com/ufohead/rss",
    parse: parseButtondownRss,
    required: true,
  },
  "ai-x-digest-web": {
    url: "https://gvr458ghvqrmp.space.mcode.io/",
    parse: parseDigestWebHtml,
    required: false,
  },
  "tubesummary-crx": {
    url: "https://clients2.google.com/service/update2/crx?response=xml&acceptformat=crx3&prodversion=131.0.0.0&x=id%3Doahngdbfgifgcjpfaoekcjfkcaeimjoh%26uc",
    parse: parseChromeCrxUpdateXml,
    required: false,
  },
  "tubesummary-cws": {
    url: "https://chromewebstore.google.com/detail/oahngdbfgifgcjpfaoekcjfkcaeimjoh?hl=en",
    parse: parseChromeWebStoreHtml,
    required: false,
  },
};

const USER_AGENT = "ufohead-github-io-news-updater/1.0 (+https://ufohead.github.io/)";

async function fetchWithRetry(url, timeoutMs = 15000, maxAttempts = 2) {
  let lastError = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { "User-Agent": USER_AGENT },
      });
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status} for ${url}`);
        if (res.status >= 500 && attempt < maxAttempts) {
          lastError = err;
          continue;
        }
        throw err;
      }
      return await res.text();
    } catch (err) {
      lastError = err;
      if (attempt >= maxAttempts) throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

async function loadPreviousStats() {
  if (!fs.existsSync(OUTPUT_PATH)) return { prevStats: null, prevContent: null };
  const prevContent = fs.readFileSync(OUTPUT_PATH, "utf8");
  const mod = await import(`${pathToFileURL(OUTPUT_PATH).href}?t=${Date.now()}`);
  return { prevStats: mod.NEWS_STATS ?? null, prevContent };
}

function writeGitHubOutput(entries) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  const lines = Object.entries(entries).map(([k, v]) => `${k}=${String(v).replace(/\r?\n/g, " ")}`);
  fs.appendFileSync(outFile, `${lines.join("\n")}\n`, "utf8");
}

async function main() {
  const { prevStats, prevContent } = await loadPreviousStats();

  const fetched = {};
  const coreFailures = [];

  await Promise.all(
    Object.entries(FEEDS).map(async ([key, cfg]) => {
      try {
        const body = await fetchWithRetry(cfg.url);
        fetched[key] = cfg.parse(body);
      } catch (err) {
        fetched[key] = null;
        console.warn(`[warn] Failed to fetch/parse ${key}: ${err.message}`);
        if (cfg.required) coreFailures.push(key);
      }
    })
  );

  if (coreFailures.length === 3 && !fetched["tubesummary-crx"] && !fetched["tubesummary-cws"]) {
    console.error("[error] All core Newsaholic and TubeSummary feeds failed; refusing to write news-stats.js");
    process.exit(1);
  }

  const { stats, warnings } = mergeNewsStats(prevStats, fetched);
  for (const w of warnings) {
    console.warn(`[warn] ${w}`);
  }

  const nextContent = formatNewsStatsModule(stats);
  const changed = prevContent !== nextContent;

  const tw = stats.shows["ai-taiwan-daily"];
  const fin = stats.shows["ai-finance-daily"];
  const digest = stats.shows["ai-x-digest"];
  const tube = stats.extensions.tubesummary;
  const summary = `TW ${tw.latestBadge} / FIN ${fin.latestBadge} / Digest ${digest.editionNumber ? `#${digest.editionNumber}` : digest.latestDateLabel} / TubeSummary ${tube.versionBadge}`;

  if (changed) {
    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(TMP_PATH, nextContent, "utf8");
    fs.renameSync(TMP_PATH, OUTPUT_PATH);
    console.log(`changed=true summary="${summary}"`);
  } else {
    console.log(`changed=false summary="${summary}"`);
  }

  writeGitHubOutput({ changed, summary });
}

main().catch((err) => {
  console.error(`[error] ${err.message}`);
  process.exit(1);
});
