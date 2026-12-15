# 勞動法令諮詢 Labor Law Help

生成式 AI 課程期末專案，不是政府網站。回答僅供參考，不具法律效力。

A generative AI course project, not a government website. For reference only, not legal advice.

| 檔案 | 內容 |
| --- | --- |
| `index.html`、`style.css` | 版面 |
| `qa.js` | 常見問題的中英文回答、陳情回函的文字，要修改回答改這個檔案 |
| `app.js` | 比對問題、試算、語言切換、介面文字 |
| `laws-zh.json`、`laws-en.json`、`laws-meta.json` | 22 部法規的條文，2026 年 12 月 15 日取自[全國法規資料庫](https://law.moj.gov.tw) |
| `vec-zh.json`、`vec-en.json` | 常見問題的語意向量。改過 `qa.js` 的問法後，網站會在瀏覽器裡重新計算 |

常見問題的回答、英文介面和程式由生成式 AI（Claude）協助撰寫。網站執行時使用 BGE、MiniLM 向量模型和 Qwen3，都在使用者的瀏覽器裡執行，不需要登入或金鑰。
