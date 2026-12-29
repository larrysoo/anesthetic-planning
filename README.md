# 麻醉計劃產生器 — Anaesthesia Plan Builder

Perioperative care — 圍術期照護工具。

輸入病人的年齡、體型、共病、氣道評估與預定術式，即時產生一份完整的圍術期計劃：風險分層、術前準備與停藥、麻醉方式、氣道計劃與以體重換算好的誘導劑量、監測與管路、術中目標、多模式止痛與 PONV 預防、術後去向與處理。

**▶ 線上使用：** https://larrysoo.github.io/anesthetic-planning/

純前端單檔（vanilla JS，無框架、無 build），離線可用（service worker），可安裝到手機主畫面。所有輸入只留在瀏覽器內，不會送到任何伺服器。

> **不是醫療器材。** 本工具為床邊決策輔助與教學用途，不提供個別病人的醫療建議。所有劑量為一般建議範圍，須依本院 protocol、藥廠仿單與臨床判斷核對後給予，並不取代麻醉科醫師的術前訪視與臨床判斷。

---

## 三種模式

選到不同族群的術式（或填入 16 歲以下的年齡）時，整份計劃的邏輯會跟著換：

| | 成人 | 小兒 | 產科 |
|---|---|---|---|
| 風險評分 | RCRI、ARISCAT、STOP-BANG、Apfel | POVOC（Eberhart） | Apfel |
| 劑量基礎 | propofol 用 LBW、rocuronium 用 IBW、sugammadex 用 TBW | 一律實際體重 | 成人基礎 + 產科固定劑量 |
| 專屬內容 | MINS 監測、停藥表、ASRA 時程 | 器械尺寸、4-2-1 輸液、EBV、喉痙攣與甦醒期躁動 | 飽胃與制酸劑、剖腹產麻醉、子宮收縮劑、PDPH |

RCRI、ARISCAT 與 STOP-BANG 未在兒童與產科族群驗證，因此在那兩種模式下不顯示。

## 內容來源

公開的圍術期風險評分與一般成人／小兒／產科麻醉照護原則：RCRI（Lee）、ARISCAT、STOP-BANG、Apfel、POVOC（Eberhart）、ASRA 區域麻醉抗凝建議、GLP-1 受體促效劑的 2024 多學會共識。本工具不收錄任何單一機構的內部 protocol。

## 本機執行

```bash
cd anesthetic-planning
python3 -m http.server 8765
# 開 http://localhost:8765/
```

> Service worker 需要 http(s) 才會註冊；用 `file://` 直接開檔案可以正常使用，但不會離線快取。手機與電腦同網段時可用電腦 IP 連入，再「加入主畫面」安裝。

## 部署

整個資料夾即可部署到 GitHub Pages 或任意靜態主機，不需 build。根目錄需含 `index.html`、`manifest.webmanifest`、`sw.js`、`icons/`、`.nojekyll`。

## 開發

- `index.html` — 整個 app（HTML + CSS + JS 單檔）。用 grep 找位置，不要整檔讀。
  - `PROCS` 術式表：`[id, 名稱, 心臟風險層級, 是否計入 RCRI 高風險術式, ARISCAT 切口, 建議區域阻斷, 可否神經軸, 族群]`
  - `COMORB` 共病表：第三個元素是分組的族群（`paed` / `obs`），只在該模式顯示
  - `body()` 體重換算 → `scores()` 評分 → `render()` 逐張卡片輸出
- `sw.js` 的 `CACHE` 版號必須與 `index.html` 標題列的 `vX.Y.Z` 一致
- 改版時兩處一起 bump，並跑 `node scripts/check.mjs`

## 紅線

repo 是公開的：只能用合成的示範資料，不得出現病人姓名、病歷號或身分證字號。

## 授權

MIT
