<img src="./banner.svg" width="100%" alt="Eric Zhuang (莊冠霖), Cybersecurity Engineer">

<p align="right"><a href="./README.md">English</a> | <b>繁體中文</b></p>

我是一名資安工程師，具備弱點研究與 CVE 協調、ISO 27001／ISMS、端點偵測與回應，以及企業資安維運經驗。我習慣同時站在攻擊者與防禦者的角度思考，並用 Python 將繁瑣流程變成可重複、可追蹤的自動化工具。

<a href="https://kuanlin.online/"><img alt="個人網站" src="https://img.shields.io/badge/%E5%80%8B%E4%BA%BA%E7%B6%B2%E7%AB%99-0F8F78?style=for-the-badge"></a> <a href="mailto:goole910805@gmail.com"><img alt="寄信給我" src="https://img.shields.io/badge/%E5%AF%84%E4%BF%A1%E7%B5%A6%E6%88%91-33524D?style=for-the-badge&logo=gmail&logoColor=white"></a> <a href="https://ithelp.ithome.com.tw/users/20171891/ironman/8352"><img alt="2025 iThome 鐵人賽" src="https://img.shields.io/badge/2025%20iThome%20%E9%90%B5%E4%BA%BA%E8%B3%BD-33524D?style=for-the-badge"></a>

**我的修正已合併到這些專案**

<a href="https://github.com/Yamato-Security"><img src="https://github.com/Yamato-Security.png?size=80" width="40" height="40" alt="Yamato Security"></a> <a href="https://github.com/abrignoni/iLEAPP"><img src="https://github.com/abrignoni.png?size=80" width="40" height="40" alt="iLEAPP / ALEAPP"></a> <a href="https://github.com/GamehunterKaan/AutoPWN-Suite"><img src="https://raw.githubusercontent.com/GamehunterKaan/AutoPWN-Suite/HEAD/images/logo.png" width="40" height="40" alt="AutoPWN Suite"></a> <a href="https://github.com/CERT-Polska/Artemis"><img src="https://github.com/CERT-Polska.png?size=80" width="40" height="40" alt="Artemis"></a> <a href="https://github.com/OpenCTI-Platform/connectors"><img src="https://github.com/OpenCTI-Platform.png?size=80" width="40" height="40" alt="OpenCTI Connectors"></a> <a href="https://github.com/open-policy-agent/regal"><img src="https://github.com/open-policy-agent.png?size=80" width="40" height="40" alt="Regal"></a> <a href="https://github.com/bruin-data/ingestr"><img src="https://github.com/bruin-data.png?size=80" width="40" height="40" alt="ingestr"></a> <a href="https://github.com/amqp-node/amqplib"><img src="https://github.com/amqp-node.png?size=80" width="40" height="40" alt="amqplib"></a> <a href="https://github.com/roundcube/roundcubemail"><img src="https://github.com/roundcube.png?size=80" width="40" height="40" alt="Roundcube"></a> <a href="https://github.com/magnussolution/magnusbilling"><img src="https://github.com/magnussolution.png?size=80" width="40" height="40" alt="MagnusBilling"></a> <a href="https://github.com/Nomadcxx/sysc-greet"><img src="https://github.com/Nomadcxx.png?size=80" width="40" height="40" alt="sysc-greet"></a> <a href="https://github.com/merenlab/anvio"><img src="https://github.com/merenlab.png?size=80" width="40" height="40" alt="anvi&#39;o"></a> <a href="https://github.com/kahlan/kahlan"><img src="https://github.com/kahlan.png?size=80" width="40" height="40" alt="Kahlan"></a> <a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance"><img src="https://github.com/chflame163.png?size=80" width="40" height="40" alt="ComfyUI LayerStyle Advance"></a>

<sub>點標題可以展開或收合各個段落。</sub>

<details>
<summary><b>開源貢獻</b></summary>
<br>

<a href="https://github.com/search?type=pullrequests&q=type%3Apr%20is%3Amerged%20author%3Aand910805%20-user%3Aand910805"><img alt="已合併的 PR" src="https://img.shields.io/github/issues-search?query=type%3Apr%20is%3Amerged%20author%3Aand910805%20-user%3Aand910805&label=%E5%B7%B2%E5%90%88%E4%BD%B5%E7%9A%84%20PR&style=for-the-badge&labelColor=10211F&color=0F8F78"></a>

這些是合併到別人維護的專案裡的修正與功能，另外還有一些[正在審查](https://github.com/search?type=pullrequests&q=type%3Apr%20is%3Aopen%20author%3Aand910805%20-user%3Aand910805)。

#### 數位鑑識與威脅獵捕

<table>
<tr>
<td width="270"><img src="https://github.com/Yamato-Security.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/Yamato-Security"><b>Yamato Security</b></a><br><sub>Hayabusa、Suzaku 等事件紀錄與雲端紀錄分析工具</sub></td>
<td width="576"><ul><li><a href="https://github.com/Yamato-Security/hayabusa"><b>Hayabusa</b></a>：新增 <code>--timestamp-check</code>，標出紀錄標頭時間與事件時間不一致的事件 <a href="https://github.com/Yamato-Security/hayabusa/pull/2014">#2014</a></li><li><a href="https://github.com/Yamato-Security/hayabusa-evtx"><b>Hayabusa EVTX</b></a>：遇到損壞的紀錄後會繼續往下讀，後面的紀錄不再遺失 <a href="https://github.com/Yamato-Security/hayabusa-evtx/pull/106">#106</a></li><li><a href="https://github.com/Yamato-Security/suzaku"><b>Suzaku</b></a>：選項被拒絕時回傳非零的結束代碼、拒絕空的時間範圍，並補上 GeoIP 資訊的測試 <a href="https://github.com/Yamato-Security/suzaku/pull/210">#210</a>, <a href="https://github.com/Yamato-Security/suzaku/pull/211">#211</a></li><li><a href="https://github.com/Yamato-Security/sigma-to-hayabusa-converter"><b>Sigma converter</b></a>：轉換時一併更新 <code>fieldref</code> 裡的欄位名稱，轉出的規則才比對得到 Security 4688 事件 <a href="https://github.com/Yamato-Security/sigma-to-hayabusa-converter/pull/62">#62</a></li></ul></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/abrignoni.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/abrignoni/iLEAPP"><b>iLEAPP</b></a> 與 <a href="https://github.com/abrignoni/ALEAPP"><b>ALEAPP</b></a><br><sub>iOS 與 Android 鑑識</sub></td>
<td width="576">兩個工具的 protobuf 解碼器現在會拒絕負數長度，避免一直重複讀取相同的欄位 <a href="https://github.com/abrignoni/iLEAPP/pull/3538">iLEAPP&nbsp;#3538</a>, <a href="https://github.com/abrignoni/ALEAPP/pull/2686">ALEAPP&nbsp;#2686</a></td>
</tr>
</table>

#### 資安掃描、情資與政策

<table>
<tr>
<td width="270"><img src="https://raw.githubusercontent.com/GamehunterKaan/AutoPWN-Suite/HEAD/images/logo.png" width="36" height="36" alt=""><br><a href="https://github.com/GamehunterKaan/AutoPWN-Suite"><b>AutoPWN Suite</b></a><br><sub>自動化弱點掃描工具</sub></td>
<td width="576"><ul><li>依網頁宣告的編碼爬取頁面 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/219">#219</a></li><li>在 Windows 上依實際位址取得本機的掃描範圍 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/222">#222</a></li><li>重新驗證 Cookie 問題時，使用回報的那一項檢查 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/227">#227</a></li><li>之後只掃描網頁時，保留主機原有的連接埠與 CVE 結果 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/228">#228</a></li><li>其中一個目標掃描失敗時，繼續掃描其餘目標 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/229">#229</a></li><li>儀表板的設定檔與排程先寫入檔案，成功後才生效 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/230">#230</a></li><li>掃描到中風險以上的網頁問題時，儀表板也會發出通知 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/231">#231</a></li><li>只把這台電腦自己的位址標示為本機 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/232">#232</a></li><li>把主機逾時時間連同單位傳給 Nmap，較長的設定不再出錯 <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/233">#233</a></li></ul></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/CERT-Polska.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/CERT-Polska/Artemis"><b>Artemis</b></a><br><sub>CERT Polska 的模組化弱點掃描工具</sub></td>
<td width="576">清除已刪除的分析所留下的工作紀錄 <a href="https://github.com/CERT-Polska/Artemis/pull/3798">#3798</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/OpenCTI-Platform.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/OpenCTI-Platform/connectors"><b>OpenCTI Connectors</b></a><br><sub>威脅情資平台</sub></td>
<td width="576">啟用 observables 時，不再漏掉 MWDB 的 C2 網址 <a href="https://github.com/OpenCTI-Platform/connectors/pull/9199">#9199</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/open-policy-agent.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/open-policy-agent/regal"><b>Regal</b></a><br><sub>Open Policy Agent 的 Rego 語法檢查工具</sub></td>
<td width="576">容器映像檔改用與正式版執行檔相同的建置標籤 <a href="https://github.com/open-policy-agent/regal/pull/2264">#2264</a></td>
</tr>
</table>

#### 資料、科學與開發工具

<table>
<tr>
<td width="270"><img src="https://github.com/bruin-data.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/bruin-data/ingestr"><b>ingestr</b></a><br><sub>在資料庫之間複製資料</sub></td>
<td width="576">把陣列載入 PostgreSQL 的 <code>numeric[]</code> 欄位時，保留小數 <a href="https://github.com/bruin-data/ingestr/pull/1597">#1597</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/amqp-node.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/amqp-node/amqplib"><b>amqplib</b></a><br><sub>Node.js 的 RabbitMQ 用戶端</sub></td>
<td width="576">連線網址裡的帳號密碼改以 UTF-8 解碼，非英文字元也能正常使用 <a href="https://github.com/amqp-node/amqplib/pull/882">#882</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/roundcube.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/roundcube/roundcubemail"><b>Roundcube</b></a><br><sub>網頁郵件用戶端</sub></td>
<td width="576">IMAP 回應裡的資料長度無效時就停止解析，不再從錯誤的位置繼續讀 <a href="https://github.com/roundcube/roundcubemail/pull/10553">#10553</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/magnussolution.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/magnussolution/magnusbilling"><b>MagnusBilling</b></a><br><sub>VoIP 業者的計費系統</sub></td>
<td width="576">讓回撥、簡訊與付款頁面在 PHP 8 上恢復正常 <a href="https://github.com/magnussolution/magnusbilling/pull/778">#778</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/Nomadcxx.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/Nomadcxx/sysc-greet"><b>sysc-greet</b></a><br><sub>Linux（greetd）的登入畫面</sub></td>
<td width="576">登入選單不再列出隱藏或程式未安裝的工作階段 <a href="https://github.com/Nomadcxx/sysc-greet/pull/166">#166</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/merenlab.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/merenlab/anvio"><b>anvi'o</b></a><br><sub>體學（'omics）資料分析平台</sub></td>
<td width="576">找回互動介面中消失的說明提示開關 <a href="https://github.com/merenlab/anvio/pull/2955">#2955</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/kahlan.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/kahlan/kahlan"><b>Kahlan</b></a><br><sub>PHP 測試框架</sub></td>
<td width="576">修正改寫 Windows 換行格式的檔案時產生錯誤程式碼的問題 <a href="https://github.com/kahlan/kahlan/pull/458">#458</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/chflame163.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance"><b>ComfyUI LayerStyle Advance</b></a><br><sub>ComfyUI 的影像編輯節點</sub></td>
<td width="576">讓 BiRefNet Ultra V2 支援半精度模型 <a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance/pull/155">#155</a></td>
</tr>
</table>

### 資安公告

<table>
<tr>
<td width="270"><a href="https://github.com/GamehunterKaan/AutoPWN-Suite/security/advisories/GHSA-6wrr-3gr2-9f79"><b>GHSA-6wrr-3gr2-9f79</b></a><br><sub>AutoPWN Suite，嚴重程度：中</sub></td>
<td width="576">我回報被掃描的網站只要送出一個 <code>Content-Type</code> 標頭，就能讓整個掃描中止。已在 2.12.0 修正。</td>
</tr>
</table>

</details>

<details open>
<summary><b>個人專案</b></summary>
<br>

<table>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/Nessus-Vulnerability-Dashboard"><b>Nessus 弱點管理儀表板</b></a><br>用 <b>Python 與 Streamlit</b> 製作，把 Nessus 掃描結果依 CVSS 嚴重程度與時間整理成清楚的圖表，方便追蹤與說明修補進度。</td>
<td width="423" valign="top"><a href="https://github.com/and910805/mini-edr"><b>mini-edr</b></a><br>用 <b>eBPF 與 Go</b> 偵測 Linux 容器執行期間的威脅，對應 MITRE ATT&amp;CK。</td>
</tr>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/eventlens"><b>EventLens</b></a><br>在本機調查 Windows 事件紀錄的工具，從可疑的登入一路追到對應的原始紀錄。</td>
<td width="423" valign="top"><a href="https://github.com/and910805/cve-repro-2026"><b>2026 CVE 復現實驗室</b></a><br>用 Docker 重現 2026 年公開的 CVE，提供漏洞版與修補版互相對照。</td>
</tr>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/APT29"><b>APT29 模擬攻擊</b></a><br>依 <b>APT29 手法</b>設計的受控攻擊路徑，涵蓋憑證存取、橫向移動與持續潛伏，用來驗證偵測規則與演練事件應變。</td>
<td width="423" valign="top"><a href="https://github.com/and910805/MLSecOps-Toolkit"><b>對抗式 AI 研究</b></a><br>用 <b>Adversarial Robustness Toolbox</b> 產生對抗樣本，評估模型的承受能力，並探討可行的防護做法。</td>
</tr>
</table>

</details>

<details open>
<summary><b>里程碑</b></summary>
<br>

- 取得 **EC-Council CEH Master**，並在 [EC-Council 全球道德駭客排行榜](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png)拿到 **2026 年 3 月全球第 2 名**。
- 以資安系列文章完成 **2025 iThome 鐵人賽**。
- CPE 大學程式能力檢定成績為全國**前 2.3%**。
- 參加過 **AIS3 EOF**、AIS3 Club 與 NCPC，曾擔任大學資安社團的社長與講師。
- 參與的研究論文發表於 **TANET & NCS 2023**。

</details>

<details>
<summary><b>證照與徽章</b></summary>
<br>

<p align="center">
  <img width="760" alt="Cybersecurity certification" src="https://github.com/user-attachments/assets/ac86db88-8356-4637-bd00-9fb15e793a01">
  <br><br>
  <img width="760" alt="EC-Council CEH Master Certificate" src="./ECC-CEHMaster-Certificate.png">
  <br><br>
  <img width="180" alt="Cybersecurity badge" src="https://github.com/user-attachments/assets/22d1cb19-2d34-4d4b-9644-ef02a0e00c01">
</p>

</details>

<details>
<summary><b>專長與工具</b></summary>
<br>

- **弱點研究：** 分析與驗證弱點、協調修補，並協助負責任的 CVE 揭露。
- **資安維運：** 監控與管理防火牆、EDR、防毒、Exchange 與資安事件，改善偵測與應變流程。
- **資安治理：** 協助 ISO 27001 與 ISMS 運作，包含風險評鑑、稽核、政策與改善追蹤。
- **以攻擊驗證防禦：** 運用 MITRE ATT&CK、弱點掃描與受控的模擬攻擊，強化防護措施。

<table>
<tr><td width="150"><b>資安</b></td><td width="696"><code>弱點管理</code> <code>CVE&nbsp;協調</code> <code>MITRE&nbsp;ATT&amp;CK</code> <code>EDR</code> <code>SIEM</code> <code>ISO&nbsp;27001&nbsp;/&nbsp;ISMS</code> <code>Nessus</code> <code>OpenVAS</code> <code>OWASP&nbsp;ZAP</code> <code>Nmap</code> <code>Wireshark</code> <code>Metasploit</code> <code>Kali&nbsp;Linux</code></td></tr>
<tr><td width="150"><b>開發</b></td><td width="696"><code>Python</code> <code>Streamlit</code> <code>Shell</code> <code>JavaScript</code> <code>TypeScript</code> <code>React</code> <code>HTML</code> <code>CSS</code></td></tr>
<tr><td width="150"><b>平台</b></td><td width="696"><code>Microsoft&nbsp;Azure</code> <code>Microsoft&nbsp;365</code> <code>Docker</code> <code>Git</code> <code>GitHub</code> <code>Linux</code> <code>Windows</code></td></tr>
</table>

</details>

<details>
<summary><b>GitHub 活動</b></summary>
<br>

<img width="100%" alt="GitHub contribution overview" src="./profile-summary-card-output/2077/0-profile-details.svg">

<img width="49%" alt="Top languages by repository" src="./profile-summary-card-output/2077/1-repos-per-language.svg"> <img width="49%" alt="Top languages by commit" src="./profile-summary-card-output/2077/2-most-commit-language.svg">
<img width="49%" alt="GitHub statistics" src="./profile-summary-card-output/2077/3-stats.svg"> <img width="49%" alt="Commit time in UTC+8" src="./profile-summary-card-output/2077/4-productive-time.svg">

<sub>每天依公開的 GitHub 活動自動產生，時區為台北（UTC+8）</sub>

</details>
