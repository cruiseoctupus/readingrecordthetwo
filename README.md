# 還沒有路過 · Ashley 的閱讀檔案

個人閱讀記錄網站第二版，記錄讀過的書、每月時間線、年度統計與年度頒獎禮。

## 結構

- `index.html` — 頁面結構
- `style.css` — 樣式
- `script.js` — 統計、圖表、搜尋篩選與渲染
- `data/books.js` — 書目資料與年度獎項（主要編輯這個檔案）

## 新增一本書

在 `data/books.js` 的 `BOOKS` 陣列加入一項：

```js
{
  "title": "書名",
  "author": "作者",
  "year": 2026,
  "month": 12,
  "genre": "小说",
  "nobel": false,
  "rating": 5,
  "note": "讀後感寫在這裡。",
  "tags": ["最喜欢"]
}
```

`rating` 可填 1–5 或 `null`；`note` 與 `tags` 可留空。

## 年度頒獎禮

在 `data/books.js` 的 `AWARDS` 陣列，把 `winner` 填上書名、`reason` 填一句得獎理由即可。

## 本地預覽

直接用瀏覽器打開 `index.html`，或在目錄執行：

```bash
python3 -m http.server 8000
```

然後打開 `http://localhost:8000`。

## 發佈

這是私人倉庫。代碼存放在 GitHub；如需公開網站，可另外啟用 GitHub Pages 或部署到其他靜態網站服務，並注意讀後感是否適合公開。
