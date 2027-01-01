import test from "node:test";
import assert from "node:assert/strict";
import {
  parseDurationMinutes,
  parseSoundOnRss,
  parseButtondownRss,
  parseDigestWebHtml,
  parseEnglishDateToIso,
  formatByteSize,
  parseChromeCrxUpdateXml,
  parseChromeWebStoreHtml,
  mergeNewsStats,
  formatNewsStatsModule,
} from "./lib/news-parsers.mjs";

const SAMPLE_SOUNDON_TW = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
  <channel>
    <title><![CDATA[AI台灣日報]]></title>
    <item>
      <title><![CDATA[AI台灣日報 EP360 [美軍空襲古巴後 聯合國安理會召開緊急會議]]]></title>
      <pubDate>Tue, 29 Dec 2026 21:02:53 GMT</pubDate>
      <itunes:duration>698</itunes:duration>
    </item>
    <item>
      <title><![CDATA[AI台灣日報 EP359 [立委鄭正鈐遭搜索 &amp; 新北檢複訊]]]></title>
      <pubDate>Mon, 28 Dec 2026 21:02:18 GMT</pubDate>
      <itunes:duration>07:07</itunes:duration>
    </item>
    <item>
      <title><![CDATA[AI台灣日報 EP358 [《GTA 6》爭議與醫界回應]]]></title>
      <pubDate>Sun, 27 Dec 2026 21:02:31 GMT</pubDate>
      <itunes:duration>517</itunes:duration>
    </item>
    <item>
      <title><![CDATA[AI台灣日報 EP357 [舊集數]]]></title>
      <pubDate>Sat, 26 Dec 2026 21:02:00 GMT</pubDate>
      <itunes:duration>480</itunes:duration>
    </item>
  </channel>
</rss>`;

const SAMPLE_SOUNDON_FIN = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
  <channel>
    <title><![CDATA[AI財經日報]]></title>
    <item>
      <title><![CDATA[AI財經日報 EP104 [台股盤前要聞：外資連續四日買超]]]></title>
      <pubDate>Tue, 29 Dec 2026 22:12:49 GMT</pubDate>
      <itunes:duration>741</itunes:duration>
    </item>
  </channel>
</rss>`;

const SAMPLE_BUTTONDOWN = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>AI 每日快報</title>
    <item>
      <title>AI X Digest 12/30｜Google 官方披露、bcrypt 作者 Provos &amp; Simon Willison</title>
      <pubDate>Tue, 29 Dec 2026 23:13:41 +0000</pubDate>
    </item>
    <item>
      <title>AI X Digest 12/29｜Ansible Galaxy 零日、CaravanCrawler</title>
      <pubDate>Mon, 28 Dec 2026 23:42:03 +0000</pubDate>
    </item>
    <item>
      <title>AI X Digest 12/28｜新加坡警方與 CSA 點名 ARTEX</title>
      <pubDate>Sun, 27 Dec 2026 23:12:53 +0000</pubDate>
    </item>
    <item>
      <title>AI X Digest 12/27｜舊版</title>
      <pubDate>Sat, 26 Dec 2026 23:10:00 +0000</pubDate>
    </item>
  </channel>
</rss>`;

const SAMPLE_WEB_HTML = `<!doctype html><html><head><title>AI X Digest</title></head><body>
<span class="date-badge">2026年12月30日更新</span>
<p>PR #1496 升到第 18 版並移除 patch</p>
<footer>第 90 版 · 產生於 2026年12月30日更新</footer>
</body></html>`;

const SAMPLE_CRX_XML = `<?xml version="1.0" encoding="UTF-8"?>
<gupdate xmlns="http://www.google.com/update2/response" protocol="2.0" server="prod">
  <app appid="oahngdbfgifgcjpfaoekcjfkcaeimjoh" status="ok">
    <updatecheck size="575450" status="ok" version="2.8.1"/>
  </app>
</gupdate>`;

const SAMPLE_CWS_HTML = `<!doctype html><html><body>
<ul>
  <li><div>Version</div><div>2.8.1</div></li>
  <li><div>Updated</div><div>December 31, 2026</div></li>
  <li><div>Size</div><div>562KiB</div></li>
</ul>
</body></html>`;

test("parseDurationMinutes handles raw seconds, MM:SS, HH:MM:SS, and invalid values", () => {
  assert.equal(parseDurationMinutes("698"), 12);
  assert.equal(parseDurationMinutes("07:07"), 7);
  assert.equal(parseDurationMinutes("01:02:30"), 63);
  assert.equal(parseDurationMinutes("0"), null);
  assert.equal(parseDurationMinutes(""), null);
  assert.equal(parseDurationMinutes("invalid"), null);
});

test("parseSoundOnRss extracts count, EP badge, decoded topic, durations, and top 3 episodes", () => {
  const tw = parseSoundOnRss(SAMPLE_SOUNDON_TW);
  assert.equal(tw.episodeCount, 4);
  assert.equal(tw.latestNumber, 360);
  assert.equal(tw.latestBadge, "EP360");
  assert.equal(tw.latestShortTopic, "美軍空襲古巴後 聯合國安理會召開緊急會議");
  assert.equal(tw.latestDurationMinutes, 12);
  assert.equal(tw.recentEpisodes.length, 3);
  assert.equal(tw.recentEpisodes[1].durationMinutes, 7);
  assert.equal(tw.recentEpisodes[1].title, "AI台灣日報 EP359 [立委鄭正鈐遭搜索 & 新北檢複訊]");
});

test("parseButtondownRss and parseDigestWebHtml parse edition, date label, and top 3 issues", () => {
  const bd = parseButtondownRss(SAMPLE_BUTTONDOWN);
  const web = parseDigestWebHtml(SAMPLE_WEB_HTML);

  assert.equal(bd.latestDateLabel, "12/30");
  assert.equal(bd.latestShortTopic, "Google 官方披露、bcrypt 作者 Provos & Simon Willison");
  assert.equal(bd.recentIssues.length, 3);
  assert.equal(web.editionNumber, 90);
  assert.equal(web.webUpdatedLabel, "2026年12月30日更新");
});

test("parseEnglishDateToIso and formatByteSize handle valid and invalid inputs deterministically", () => {
  assert.equal(parseEnglishDateToIso("December 31, 2026"), "2026-12-31");
  assert.equal(parseEnglishDateToIso("Jan 5, 2027"), "2027-01-05");
  assert.equal(parseEnglishDateToIso("February 30, 2026"), null);
  assert.equal(parseEnglishDateToIso("not a date"), null);
  assert.equal(formatByteSize(575450), "562KiB");
  assert.equal(formatByteSize(2 * 1024 * 1024), "2MiB");
  assert.equal(formatByteSize(512), "512B");
  assert.equal(formatByteSize(0), null);
});

test("parseChromeCrxUpdateXml parses version, badge, and KiB size, throwing on invalid XML", () => {
  const crx = parseChromeCrxUpdateXml(SAMPLE_CRX_XML);
  assert.deepEqual(crx, {
    version: "2.8.1",
    versionBadge: "v2.8.1",
    sizeBytes: 575450,
    sizeLabel: "562KiB",
  });
  assert.throws(() => parseChromeCrxUpdateXml('<updatecheck status="noupdate"/>'), /not ok/);
  assert.throws(() => parseChromeCrxUpdateXml('<updatecheck status="ok" version="beta"/>'), /invalid or missing version/);
  assert.throws(() => parseChromeCrxUpdateXml("<gupdate/>"), /missing <updatecheck>/);
});

test("parseChromeWebStoreHtml parses version, ISO date, and size without relying on CSS classes", () => {
  const cws = parseChromeWebStoreHtml(SAMPLE_CWS_HTML);
  assert.deepEqual(cws, {
    version: "2.8.1",
    versionBadge: "v2.8.1",
    updatedDate: "2026-12-31",
    sizeLabel: "562KiB",
  });
  assert.throws(() => parseChromeWebStoreHtml("<html><body>no version here</body></html>"), /invalid or missing Version/);
});

test("mergeNewsStats and formatNewsStatsModule are deterministic and idempotent", () => {
  const fetched = {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": parseChromeCrxUpdateXml(SAMPLE_CRX_XML),
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  };

  const first = mergeNewsStats(null, fetched);
  const firstCode = formatNewsStatsModule(first.stats);
  const second = mergeNewsStats(first.stats, fetched);
  const secondCode = formatNewsStatsModule(second.stats);

  assert.equal(first.warnings.length, 0);
  assert.equal(second.warnings.length, 0);
  assert.equal(first.stats.updatedAt, "2026-12-31");
  assert.equal(first.stats.shows["ai-x-digest"].editionBadge, "ISSUE 90");
  assert.deepEqual(first.stats.extensions.tubesummary, {
    version: "2.8.1",
    versionBadge: "v2.8.1",
    updatedDate: "2026-12-31",
    sizeLabel: "562KiB",
  });
  assert.equal(secondCode, firstCode);
});

test("mergeNewsStats preserves previous valid Finance Daily stats on partial fetch failure", () => {
  const baseline = mergeNewsStats(null, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": parseChromeCrxUpdateXml(SAMPLE_CRX_XML),
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  }).stats;

  const updatedTwXml = SAMPLE_SOUNDON_TW.replace("EP360", "EP361");
  const merged = mergeNewsStats(baseline, {
    "ai-taiwan-daily": parseSoundOnRss(updatedTwXml),
    "ai-finance-daily": null,
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": null,
    "tubesummary-crx": parseChromeCrxUpdateXml(SAMPLE_CRX_XML),
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  });

  assert.equal(merged.stats.shows["ai-taiwan-daily"].latestBadge, "EP361");
  assert.equal(merged.stats.shows["ai-finance-daily"].latestBadge, "EP104");
  assert.equal(merged.stats.shows["ai-x-digest"].editionNumber, 90);
  assert.equal(merged.stats.extensions.tubesummary.versionBadge, "v2.8.1");
  assert.equal(merged.warnings.length, 2);
});

test("mergeNewsStats omits stale CWS date/size when CRX version is newer (CDN lag guard)", () => {
  const baseline = mergeNewsStats(null, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": parseChromeCrxUpdateXml(SAMPLE_CRX_XML),
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  }).stats;

  const newerCrx = parseChromeCrxUpdateXml(
    '<gupdate><app><updatecheck status="ok" version="2.9.0" size="614400"/></app></gupdate>'
  );
  const merged = mergeNewsStats(baseline, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": newerCrx,
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  });

  assert.deepEqual(merged.stats.extensions.tubesummary, {
    version: "2.9.0",
    versionBadge: "v2.9.0",
    updatedDate: null,
    sizeLabel: "600KiB",
  });
  assert.equal(merged.stats.updatedAt, "2026-12-30");
  assert.ok(merged.warnings.some((w) => w.includes("lags behind CRX")));
});

test("mergeNewsStats falls back to CWS when CRX fails and preserves baseline when both fail", () => {
  const baseline = mergeNewsStats(null, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": parseChromeCrxUpdateXml(SAMPLE_CRX_XML),
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  }).stats;

  const cwsFallback = mergeNewsStats(baseline, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": null,
    "tubesummary-cws": parseChromeWebStoreHtml(SAMPLE_CWS_HTML),
  });
  assert.equal(cwsFallback.stats.extensions.tubesummary.versionBadge, "v2.8.1");
  assert.ok(cwsFallback.warnings.some((w) => w.includes("HTML fallback")));

  const bothFailed = mergeNewsStats(baseline, {
    "ai-taiwan-daily": parseSoundOnRss(SAMPLE_SOUNDON_TW),
    "ai-finance-daily": parseSoundOnRss(SAMPLE_SOUNDON_FIN),
    "ai-x-digest-rss": parseButtondownRss(SAMPLE_BUTTONDOWN),
    "ai-x-digest-web": parseDigestWebHtml(SAMPLE_WEB_HTML),
    "tubesummary-crx": null,
    "tubesummary-cws": null,
  });
  assert.deepEqual(bothFailed.stats.extensions.tubesummary, baseline.extensions.tubesummary);
  assert.ok(bothFailed.warnings.some((w) => w.includes("Preserved previous stats for tubesummary")));
});

test("empty or malformed RSS feeds throw at the parsing boundary", () => {
  assert.throws(() => parseSoundOnRss("<rss><channel></channel></rss>"), /zero <item>/);
  assert.throws(() => parseSoundOnRss("<rss><item></item></rss>"), /missing <title>/);
  assert.throws(() => parseButtondownRss("<html>not rss</html>"), /zero <item>/);
});
