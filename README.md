# ufohead's Projects (`ufohead.github.io`)

日常的小痛點 轉化為 順手的小工具。

Sheng-Wen Tseng (`ufohead`) 的 side projects 作品牆，採用模組化 Bento 格線、純靜態 HTML5、Vanilla CSS 與 ES Module JavaScript 建置，可直接由 GitHub Pages 託管（無打包流程或 CI Build）。

## 收錄作品

### 新聞狂系列（每日資訊流）
- **AI台灣日報** — 每日台灣新聞 Podcast（Apple Podcasts / SoundOn）
- **AI財經日報** — 每日台股與總經 Podcast（Apple Podcasts / SoundOn）
- **AI X Digest** — 每日 AI Coding 動態電子報（Web / Buttondown）

### 工具與自動化
- **TubeSummary** — Chrome 擴充功能（YouTube AI 摘要與 Grid View 2.0）
- **物業管理用 LINE Bot** — 住戶端與管理中心端雙 Bot 協作（私有部署）
- **PodcastSync** — macOS 原生 App（Swift，開發中，支援同步到 Shokz 游泳用耳機）

## 檔案結構

```text
.
├── .nojekyll
├── index.html          # 頁面骨架、SEO metadata 與松青綠 U favicon
├── styles.css          # 暖米白 × 松青綠 Bento 格線設計系統
├── app.js              # Bento 作品牆、系列合輯、分類篩選、雙語切換與詳情頁
├── data/
│   └── projects.js     # SERIES、PROJECTS 與雙語文案的單一資料來源
└── assets/
    └── icons/          # 6 張 256×256 PNG 作品圖示
```

## 新增或修改作品

1. 將 256×256 PNG 圖示放入 `assets/icons/`。
2. 在 `data/projects.js` 的 `PROJECTS` 陣列新增或編輯資料；若屬於系列作品，填入對應 `seriesId` 並同步加入 `SERIES` 的 `memberIds`。
3. 確認 `index.html` 在本機靜態伺服器可正常開啟即可部署。
