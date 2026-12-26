<img src="./banner.svg" width="100%" alt="莊冠霖 Eric Zhuang｜資安工程師">

[English](./README.md) · **繁體中文**　/　[個人網站](https://kuanlin.online/) · [聯絡我](mailto:goole910805@gmail.com)

我是 Eric，從事產品資安與 CVE 協調。我寫工具讓調查人員能從告警回到原始紀錄，也讓維運團隊能用下一次掃描結果核對修補進度。

截至 2026 年 12 月 26 日，**25 個外部公開儲存庫**已合併我提交的 [**35 筆 PR**](https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Aand910805+-user%3Aand910805&type=pullrequests)。

**一筆紀錄損壞，後面的事件還讀得到嗎？** 在一份 Windows 事件紀錄測試檔中，原本的解析器只能讀出 335 筆。[我修改了 Hayabusa EVTX 的解析邏輯](https://github.com/Yamato-Security/hayabusa-evtx/pull/106)，讓它在同一區塊裡繼續往下讀。修改後，同一份檔案能讀出 **449 筆**，損壞的那一筆仍會回報錯誤。

## 精選作品

| 專案 | 可以從這裡開始 |
| --- | --- |
| [EventLens](https://github.com/and910805/eventlens) · Go | 打開內建的 Windows 登入範例，從一則可疑登入回查主機、時間與原始紀錄編號。[看證據畫面](https://github.com/and910805/eventlens/blob/main/docs/screenshots/eventlens-windows-demo.png) |
| [mini-edr](https://github.com/and910805/mini-edr) · Go、eBPF | 從 Linux 容器告警沿著父子程序往回查，找出最初啟動它的服務。[看事件欄位](https://github.com/and910805/mini-edr/blob/main/docs/events.md) |
| [Nessus 弱點管理儀表板](https://github.com/and910805/Nessus-Vulnerability-Dashboard) · Python、Streamlit | 比較每日快照，估算優先修哪些項目能降低最多曝險，再用後續掃描追蹤進度。[看修補效益分析](https://github.com/and910805/Nessus-Vulnerability-Dashboard/blob/mainer/docs/screenshots/what-if-desktop.png) |

## 開源貢獻精選

- [traceml #762](https://github.com/traceopt-ai/traceml/pull/762) · 複製一個最佳化器後，訓練時更新的卻是原本的參數。我修正了這個問題，也讓 PyTorch 的學習率排程器能搭配包裝後的最佳化器使用。
- [dsh-video-storyboard #113](https://github.com/SAOS-3624/dsh-video-storyboard/pull/113) · 我修正語音辨識服務的關閉時機。在兩個工作並行的測試裡，原本耗時較長的工作會失敗，修正後兩個工作都拿到了逐字稿。
- [OpenCTI Connectors #9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) · 我修正 MWDB 匯入時遺漏指揮控制網址的問題，並補上測試，確認啟用可觀測物件後仍能保留這些網址。
- [ingestr #1597](https://github.com/bruin-data/ingestr/pull/1597) · 我修正小數陣列匯入 PostgreSQL 時，`1.23` 可能在沒有警告的情況下變成 `1` 的問題。

<details>
<summary>展開完整清單 · 25 個儲存庫，35 筆已合併 PR</summary>

### 數位鑑識與資安

| 專案 | 改了什麼 | 已合併的 PR |
| --- | --- | --- |
| [Hayabusa EVTX](https://github.com/Yamato-Security/hayabusa-evtx) | 遇到損壞紀錄時回報錯誤，並繼續讀取同一區塊的後續事件。 | [#106](https://github.com/Yamato-Security/hayabusa-evtx/pull/106) |
| [Hayabusa](https://github.com/Yamato-Security/hayabusa) | 標記紀錄標頭與事件時間相差至少一秒的 Windows 事件。 | [#2014](https://github.com/Yamato-Security/hayabusa/pull/2014) |
| [Suzaku](https://github.com/Yamato-Security/suzaku) | 修正無效參數的結束狀態，並補上 CloudTrail 報表的 GeoIP 測試。 | [#210](https://github.com/Yamato-Security/suzaku/pull/210) · [#211](https://github.com/Yamato-Security/suzaku/pull/211) |
| [Sigma to Hayabusa](https://github.com/Yamato-Security/sigma-to-hayabusa-converter) | 轉換程序建立規則時，同步更新規則引用的欄位名稱。 | [#62](https://github.com/Yamato-Security/sigma-to-hayabusa-converter/pull/62) |
| [iLEAPP](https://github.com/abrignoni/iLEAPP) | 讓 iOS 鑑識工具在遇到異常的 protobuf 欄位長度時停止重複解析。 | [#3538](https://github.com/abrignoni/iLEAPP/pull/3538) |
| [ALEAPP](https://github.com/abrignoni/ALEAPP) | 將相同的解碼修正套用到 Android 鑑識工具。 | [#2686](https://github.com/abrignoni/ALEAPP/pull/2686) |
| [OpenCTI Connectors](https://github.com/OpenCTI-Platform/connectors) | 修正啟用可觀測物件後，MWDB 匯入時遺漏指揮控制網址的問題。 | [#9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) |
| [Regal](https://github.com/open-policy-agent/regal) | 讓容器映像和正式發行的執行檔使用一致的建置標籤。 | [#2264](https://github.com/open-policy-agent/regal/pull/2264) |
| [CERT Polska · Artemis](https://github.com/CERT-Polska/Artemis) | 刪除分析時一併清理殘留的工作紀錄。 | [#3798](https://github.com/CERT-Polska/Artemis/pull/3798) |
| [AutoPWN Suite](https://github.com/GamehunterKaan/AutoPWN-Suite) | 修正報表、設定儲存、輸入驗證與錯誤處理。 | [#219](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/219) · [#222](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/222) · [#227](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/227) · [#228](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/228) · [#229](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/229) · [#230](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/230) · [#231](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/231) · [#232](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/232) · [#233](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/233) · [#234](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/234) |

### 資料、AI 與開發工具

| 專案 | 改了什麼 | 已合併的 PR |
| --- | --- | --- |
| [traceml](https://github.com/traceopt-ai/traceml) | 修正 PyTorch 學習率排程器的相容性，讓最佳化器副本只更新自己的參數。 | [#762](https://github.com/traceopt-ai/traceml/pull/762) |
| [dsh-video-storyboard](https://github.com/SAOS-3624/dsh-video-storyboard) | 工作結束後自動停止閒置的語音辨識服務，並保護仍在執行的其他工作。 | [#113](https://github.com/SAOS-3624/dsh-video-storyboard/pull/113) |
| [ingestr](https://github.com/bruin-data/ingestr) | 保留匯入 PostgreSQL 數值陣列時的小數位。 | [#1597](https://github.com/bruin-data/ingestr/pull/1597) |
| [dxf-rs](https://github.com/ixmilia/dxf-rs) | 寫入 DXF 圖檔時略過會引發驗證錯誤的預設透明度值。 | [#115](https://github.com/ixmilia/dxf-rs/pull/115) |
| [amqplib](https://github.com/amqp-node/amqplib) | 以 UTF-8 正確解讀連線網址中的非 ASCII 字元。 | [#882](https://github.com/amqp-node/amqplib/pull/882) |
| [Kahlan](https://github.com/kahlan/kahlan) | 修正在 Windows 換行格式下，註解後方的 PHP 程式碼改寫錯誤。 | [#458](https://github.com/kahlan/kahlan/pull/458) |
| [ComfyUI LayerStyle Advance](https://github.com/chflame163/ComfyUI_LayerStyle_Advance) | 讓 BiRefNet Ultra V2 的輸入精度與半精度模型一致。 | [#155](https://github.com/chflame163/ComfyUI_LayerStyle_Advance/pull/155) |
| [anvi’o](https://github.com/merenlab/anvio) | 恢復互動介面的提示說明開關。 | [#2955](https://github.com/merenlab/anvio/pull/2955) |

### 應用程式與平台

| 專案 | 改了什麼 | 已合併的 PR |
| --- | --- | --- |
| [Roundcube](https://github.com/roundcube/roundcubemail) | 遇到格式錯誤的 IMAP 長度欄位時停止解析，避免後續讀取錯位。 | [#10553](https://github.com/roundcube/roundcubemail/pull/10553) |
| [Rebecca](https://github.com/rebeccapanel/Rebecca) | 統一用 UTC 儲存暫停期限，讓各資料庫對無效日期的處理一致。 | [#257](https://github.com/rebeccapanel/Rebecca/pull/257) |
| [PiDeck](https://github.com/ayuayue/PiDeck) | 修正原生 Wayland 環境下，視窗還原後尺寸變小的問題。 | [#795](https://github.com/ayuayue/PiDeck/pull/795) |
| [loa-logs](https://github.com/snoww/loa-logs) | 當最新版缺少必要元件時，讓 Linux 安裝與更新流程仍可完成。 | [#217](https://github.com/snoww/loa-logs/pull/217) |
| [sysc-greet](https://github.com/Nomadcxx/sysc-greet) | 讓 Linux 登入畫面略過不可用或已設定隱藏的工作階段。 | [#166](https://github.com/Nomadcxx/sysc-greet/pull/166) |
| [ageServer](https://github.com/luskaner/ageServer) | 修正伺服器讀取遊戲客戶端所傳物品檢查碼的方式。 | [#784](https://github.com/luskaner/ageServer/pull/784) |
| [MagnusBilling](https://github.com/magnussolution/magnusbilling) | 修正 PHP 8 環境下回撥、簡訊與付款頁面的錯誤。 | [#778](https://github.com/magnussolution/magnusbilling/pull/778) |

</details>

[在 GitHub 查看最新合併紀錄](https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Aand910805+-user%3Aand910805&type=pullrequests)

## 調查筆記與寫作

[下載站怎麼突然回傳一整排 HTTP 500？](https://github.com/and910805/incident-response-lab-notes/blob/mainer/labs/02-s3-download-outage.md) 在這場課堂演練中，我用 CloudTrail 與部署紀錄追查 S3 物件覆寫，釐清哪些檔案讀取失敗，以及判斷資料是否外流還缺哪些證據。

[2025 iThome 鐵人賽系列](https://ithelp.ithome.com.tw/users/20171891/ironman/8352) · [事件應變演練筆記](https://github.com/and910805/incident-response-lab-notes) · [Windows 桌面工具](https://github.com/and910805/QuotaDock)

<details>
<summary>證照與經歷</summary>

我做過企業資安維運、端點偵測與 ISO 27001 導入，也曾在大學資安社團授課。

**CEH Master** · [EC-Council 2026 年 3 月全球排行榜第 2 名](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png)

<img src="./ECC-CEHMaster-Certificate.png" width="680" alt="EC-Council CEH Master 證書">

</details>
