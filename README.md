# ufohead AI Works (`ufohead.github.io`)

Sheng-Wen Tseng (`ufohead`) 的 AI side projects 作品集網站，採用純靜態 HTML5、Vanilla CSS 與 ES Module JavaScript 建置，可直接由 GitHub Pages 託管（無需打包流程或 CI Build）。

## 收錄作品

- **TubeSummary** — Chrome 擴充功能（YouTube AI 摘要與 Grid View 2.0）
- **物業管理用 LINE Bot** — 住戶端與管理中心端雙 Bot 協作（私有部署）
- **AI台灣日報** — 每日台灣新聞 Podcast（Apple Podcasts / SoundOn）
- **AI財經日報** — 每日台股與總經 Podcast（Apple Podcasts / SoundOn）
- **AI X Digest** — 每日 AI Coding 動態電子報（Web / Buttondown）
- **PodcastSync** — macOS 原生 App（Swift，開發中）

## 檔案結構

```text
.
├── .nojekyll
├── index.html          # 頁面骨架、SEO metadata 與內嵌 SVG favicon
├── styles.css          # 設計系統與響應式版面樣式
├── app.js              # 首頁、分類篩選、雙語切換與 #project/<slug> 詳情頁
├── data/
│   └── projects.js     # 所有作品、里程碑與雙語文案的單一資料來源
└── assets/
    └── icons/          # 6 張 256×256 PNG 圓角方形作品圖示
```

## 新增或修改作品

1. 將 256×256 PNG 圖示放入 `assets/icons/`。
2. 在 `data/projects.js` 的 `PROJECTS` 陣列新增或編輯一筆資料（包含 `zh` / `en` 欄位、`status`、`category`、`links`、`features`、`highlights`、`stack` 與 `faq`）。
3. 確認 `index.html` 在本機靜態伺服器可正常開啟即可部署。
