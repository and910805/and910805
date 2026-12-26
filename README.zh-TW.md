<img src="./banner.svg" width="100%" alt="莊冠霖 Eric Zhuang｜資安工程師">

[English](./README.md) · **繁體中文**　/　[個人網站](https://kuanlin.online/) · [聯絡我](mailto:goole910805@gmail.com)

我是 Eric，從事產品資安與 CVE 協調。我寫工具讓調查人員能從告警回到原始紀錄，也讓維運團隊能用下一次掃描結果核對修補進度。

**一筆紀錄損壞，後面的事件還讀得到嗎？** 在一份 Windows 事件紀錄測試檔中，原本的解析器只能讀出 335 筆。[我修改了 Hayabusa EVTX 的解析邏輯](https://github.com/Yamato-Security/hayabusa-evtx/pull/106)，讓它在同一區塊裡繼續往下讀。修改後，同一份檔案能讀出 **449 筆**，損壞的那一筆仍會回報錯誤。

## 精選作品

| 專案 | 可以從這裡開始 |
| --- | --- |
| [EventLens](https://github.com/and910805/eventlens) · Go | 打開內建的 Windows 登入範例，從一則可疑登入回查主機、時間與原始紀錄編號。[看證據畫面](https://github.com/and910805/eventlens/blob/main/docs/screenshots/eventlens-windows-demo.png) |
| [mini-edr](https://github.com/and910805/mini-edr) · Go、eBPF | 從 Linux 容器告警沿著父子程序往回查，找出最初啟動它的服務。[看事件欄位](https://github.com/and910805/mini-edr/blob/main/docs/events.md) |
| [Nessus 弱點管理儀表板](https://github.com/and910805/Nessus-Vulnerability-Dashboard) · Python、Streamlit | 比較每日快照，估算優先修哪些項目能降低最多曝險，再用後續掃描追蹤進度。[看修補效益分析](https://github.com/and910805/Nessus-Vulnerability-Dashboard/blob/mainer/docs/screenshots/what-if-desktop.png) |

## 其他已合併的開源貢獻

- [Hayabusa #2014](https://github.com/Yamato-Security/hayabusa/pull/2014) · 我加入 `--timestamp-check`，標出紀錄標頭時間與事件時間相差至少一秒的 Windows 事件。
- [OpenCTI Connectors #9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) · 我修正 MWDB 匯入問題，避免啟用可觀測物件時漏掉惡意程式的指揮控制網址。
- [ingestr #1597](https://github.com/bruin-data/ingestr/pull/1597) · 我修正小數陣列匯入 PostgreSQL 時，`1.23` 可能在沒有警告的情況下變成 `1` 的問題。

[查看我在其他專案已合併的 PR](https://github.com/search?q=is%3Apr+is%3Amerged+author%3Aand910805+-user%3Aand910805&type=pullrequests)

## 調查筆記與寫作

[下載站怎麼突然回傳一整排 HTTP 500？](https://github.com/and910805/incident-response-lab-notes/blob/mainer/labs/02-s3-download-outage.md) 在這場課堂演練中，我用 CloudTrail 與部署紀錄追查 S3 物件覆寫，釐清哪些檔案讀取失敗，以及判斷資料是否外流還缺哪些證據。

[2025 iThome 鐵人賽系列](https://ithelp.ithome.com.tw/users/20171891/ironman/8352) · [事件應變演練筆記](https://github.com/and910805/incident-response-lab-notes) · [Windows 桌面工具](https://github.com/and910805/QuotaDock)

<details>
<summary>證照與經歷</summary>

我做過企業資安維運、端點偵測與 ISO 27001 導入，也曾在大學資安社團授課。

**CEH Master** · [EC-Council 2026 年 3 月全球排行榜第 2 名](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png)

<img src="./ECC-CEHMaster-Certificate.png" width="680" alt="EC-Council CEH Master 證書">

</details>
