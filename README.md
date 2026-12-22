# 十秩設計官網（shizhi.com.tw）

放在 Vercel 上的靜態網站：推到 GitHub（shizhi-design/shizhi-website）的 main 就會自動更新。

- `index.html`：首頁　`projects.html`：全部作品頁　`style.css`、`app.js`：樣式與功能
- 作品與照片：在營運系統的「官網作品」管理，按「發布到網站」後約 1 分鐘更新。
  網站讀 `/admin/api/public/website/shizhi/projects`；讀不到時才退回讀 `content/projects.json`（舊資料，備用）。
- 預約表單：送到營運系統（`/admin/api/public/website/shizhi/booking`），會新增一筆客戶、提醒負責人，並寄 Email 通知。
- `/admin`：轉到營運系統（設定在 `vercel.json`），網址列維持 shizhi.com.tw/admin。
