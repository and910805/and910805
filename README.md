<img src="./banner.svg" width="100%" alt="Eric Zhuang (莊冠霖), Cybersecurity Engineer">

<p align="right"><b>English</b> | <a href="./README.zh-TW.md">繁體中文</a></p>

I'm a cybersecurity engineer with hands-on experience in vulnerability research and CVE coordination, ISO 27001/ISMS, endpoint detection and response, and enterprise security operations. I combine an attacker's perspective with a defender's discipline, and use Python to turn repetitive work into reliable, traceable automation.

<a href="https://kuanlin.online/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-0F8F78?style=for-the-badge"></a> <a href="mailto:goole910805@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-33524D?style=for-the-badge&logo=gmail&logoColor=white"></a> <a href="https://ithelp.ithome.com.tw/users/20171891/ironman/8352"><img alt="2025 iThome Ironman" src="https://img.shields.io/badge/2025%20iThome%20Ironman-33524D?style=for-the-badge"></a>

**My fixes are merged into**

<a href="https://github.com/Yamato-Security"><img src="https://github.com/Yamato-Security.png?size=80" width="40" height="40" alt="Yamato Security"></a> <a href="https://github.com/abrignoni/iLEAPP"><img src="https://github.com/abrignoni.png?size=80" width="40" height="40" alt="iLEAPP / ALEAPP"></a> <a href="https://github.com/GamehunterKaan/AutoPWN-Suite"><img src="https://raw.githubusercontent.com/GamehunterKaan/AutoPWN-Suite/HEAD/images/logo.png" width="40" height="40" alt="AutoPWN Suite"></a> <a href="https://github.com/CERT-Polska/Artemis"><img src="https://github.com/CERT-Polska.png?size=80" width="40" height="40" alt="Artemis"></a> <a href="https://github.com/OpenCTI-Platform/connectors"><img src="https://github.com/OpenCTI-Platform.png?size=80" width="40" height="40" alt="OpenCTI Connectors"></a> <a href="https://github.com/open-policy-agent/regal"><img src="https://github.com/open-policy-agent.png?size=80" width="40" height="40" alt="Regal"></a> <a href="https://github.com/bruin-data/ingestr"><img src="https://github.com/bruin-data.png?size=80" width="40" height="40" alt="ingestr"></a> <a href="https://github.com/amqp-node/amqplib"><img src="https://github.com/amqp-node.png?size=80" width="40" height="40" alt="amqplib"></a> <a href="https://github.com/roundcube/roundcubemail"><img src="https://github.com/roundcube.png?size=80" width="40" height="40" alt="Roundcube"></a> <a href="https://github.com/magnussolution/magnusbilling"><img src="https://github.com/magnussolution.png?size=80" width="40" height="40" alt="MagnusBilling"></a> <a href="https://github.com/Nomadcxx/sysc-greet"><img src="https://github.com/Nomadcxx.png?size=80" width="40" height="40" alt="sysc-greet"></a> <a href="https://github.com/merenlab/anvio"><img src="https://github.com/merenlab.png?size=80" width="40" height="40" alt="anvi&#39;o"></a> <a href="https://github.com/kahlan/kahlan"><img src="https://github.com/kahlan.png?size=80" width="40" height="40" alt="Kahlan"></a> <a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance"><img src="https://github.com/chflame163.png?size=80" width="40" height="40" alt="ComfyUI LayerStyle Advance"></a>

<sub>Click a heading to open or close a section.</sub>

<details>
<summary><b>Open Source Contributions</b></summary>
<br>

<a href="https://github.com/search?type=pullrequests&q=type%3Apr%20is%3Amerged%20author%3Aand910805%20-user%3Aand910805"><img alt="merged pull requests" src="https://img.shields.io/github/issues-search?query=type%3Apr%20is%3Amerged%20author%3Aand910805%20-user%3Aand910805&label=merged%20pull%20requests&style=for-the-badge&labelColor=10211F&color=0F8F78"></a>

Fixes and features merged into projects maintained by other people. More are [in review](https://github.com/search?type=pullrequests&q=type%3Apr%20is%3Aopen%20author%3Aand910805%20-user%3Aand910805).

#### Digital forensics and threat hunting

<table>
<tr>
<td width="270"><img src="https://github.com/Yamato-Security.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/Yamato-Security"><b>Yamato Security</b></a><br><sub>Hayabusa, Suzaku and their tools for event log and cloud log analysis</sub></td>
<td width="576"><ul><li><a href="https://github.com/Yamato-Security/hayabusa"><b>Hayabusa</b></a> added <code>--timestamp-check</code>, which flags events whose record header time and event time do not match <a href="https://github.com/Yamato-Security/hayabusa/pull/2014">#2014</a></li><li><a href="https://github.com/Yamato-Security/hayabusa-evtx"><b>Hayabusa EVTX</b></a> keeps reading a log chunk after a damaged record, so the records behind it are no longer lost <a href="https://github.com/Yamato-Security/hayabusa-evtx/pull/106">#106</a></li><li><a href="https://github.com/Yamato-Security/suzaku"><b>Suzaku</b></a> returns a non-zero exit code on rejected options, refuses empty time ranges, and has tests for GeoIP enrichment <a href="https://github.com/Yamato-Security/suzaku/pull/210">#210</a>, <a href="https://github.com/Yamato-Security/suzaku/pull/211">#211</a></li><li><a href="https://github.com/Yamato-Security/sigma-to-hayabusa-converter"><b>Sigma converter</b></a> renames the field inside <code>fieldref</code> values, so converted rules can match Security 4688 events <a href="https://github.com/Yamato-Security/sigma-to-hayabusa-converter/pull/62">#62</a></li></ul></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/abrignoni.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/abrignoni/iLEAPP"><b>iLEAPP</b></a> and <a href="https://github.com/abrignoni/ALEAPP"><b>ALEAPP</b></a><br><sub>iOS and Android forensics</sub></td>
<td width="576">Both now reject a negative length in the protobuf decoder, which could make it read the same fields forever <a href="https://github.com/abrignoni/iLEAPP/pull/3538">iLEAPP&nbsp;#3538</a>, <a href="https://github.com/abrignoni/ALEAPP/pull/2686">ALEAPP&nbsp;#2686</a></td>
</tr>
</table>

#### Security scanning, intelligence and policy

<table>
<tr>
<td width="270"><img src="https://raw.githubusercontent.com/GamehunterKaan/AutoPWN-Suite/HEAD/images/logo.png" width="36" height="36" alt=""><br><a href="https://github.com/GamehunterKaan/AutoPWN-Suite"><b>AutoPWN Suite</b></a><br><sub>Automated vulnerability scanner</sub></td>
<td width="576"><ul><li>Crawls pages in the encoding they declare <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/219">#219</a></li><li>Reads the local scan range on Windows from the exact address <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/222">#222</a></li><li>Replays a cookie finding with the check it reports <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/227">#227</a></li><li>Keeps a host's ports and CVEs after a later web-only scan <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/228">#228</a></li><li>Continues with the remaining targets when one port scan fails <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/229">#229</a></li><li>Writes dashboard profiles and schedules to disk before they take effect <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/230">#230</a></li><li>Sends the dashboard notification for web findings of medium severity or higher <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/231">#231</a></li><li>Marks only this machine's own addresses as local <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/232">#232</a></li><li>Passes the host timeout to Nmap with its unit, so long timeouts no longer fail <a href="https://github.com/GamehunterKaan/AutoPWN-Suite/pull/233">#233</a></li></ul></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/CERT-Polska.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/CERT-Polska/Artemis"><b>Artemis</b></a><br><sub>CERT Polska's modular vulnerability scanner</sub></td>
<td width="576">Removes the leftover task records of deleted analyses <a href="https://github.com/CERT-Polska/Artemis/pull/3798">#3798</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/OpenCTI-Platform.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/OpenCTI-Platform/connectors"><b>OpenCTI Connectors</b></a><br><sub>Threat intelligence platform</sub></td>
<td width="576">Keeps MWDB URL C2 entries that were dropped when observables were enabled <a href="https://github.com/OpenCTI-Platform/connectors/pull/9199">#9199</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/open-policy-agent.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/open-policy-agent/regal"><b>Regal</b></a><br><sub>Linter for Open Policy Agent's Rego</sub></td>
<td width="576">Builds the container images with the same build tags as the release binaries <a href="https://github.com/open-policy-agent/regal/pull/2264">#2264</a></td>
</tr>
</table>

#### Data, science and developer tools

<table>
<tr>
<td width="270"><img src="https://github.com/bruin-data.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/bruin-data/ingestr"><b>ingestr</b></a><br><sub>Copies data between databases</sub></td>
<td width="576">Keeps the decimals when arrays are loaded into PostgreSQL <code>numeric[]</code> columns <a href="https://github.com/bruin-data/ingestr/pull/1597">#1597</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/amqp-node.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/amqp-node/amqplib"><b>amqplib</b></a><br><sub>RabbitMQ client for Node.js</sub></td>
<td width="576">Decodes the username and password in a connection URL as UTF-8, so non-English characters work <a href="https://github.com/amqp-node/amqplib/pull/882">#882</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/roundcube.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/roundcube/roundcubemail"><b>Roundcube</b></a><br><sub>Webmail client</sub></td>
<td width="576">Stops parsing an IMAP response at an invalid literal length instead of reading on at the wrong place <a href="https://github.com/roundcube/roundcubemail/pull/10553">#10553</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/magnussolution.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/magnussolution/magnusbilling"><b>MagnusBilling</b></a><br><sub>Billing system for VoIP providers</sub></td>
<td width="576">Made the callback, SMS and payment pages work on PHP 8 <a href="https://github.com/magnussolution/magnusbilling/pull/778">#778</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/Nomadcxx.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/Nomadcxx/sysc-greet"><b>sysc-greet</b></a><br><sub>Login screen for Linux (greetd)</sub></td>
<td width="576">Leaves out sessions that are hidden or whose program is not installed <a href="https://github.com/Nomadcxx/sysc-greet/pull/166">#166</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/merenlab.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/merenlab/anvio"><b>anvi'o</b></a><br><sub>Analysis platform for 'omics data</sub></td>
<td width="576">Brought back the lost switch for help tooltips in the interactive interface <a href="https://github.com/merenlab/anvio/pull/2955">#2955</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/kahlan.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/kahlan/kahlan"><b>Kahlan</b></a><br><sub>PHP test framework</sub></td>
<td width="576">Fixed code patching of files with Windows line endings <a href="https://github.com/kahlan/kahlan/pull/458">#458</a></td>
</tr>
<tr>
<td width="270"><img src="https://github.com/chflame163.png?size=80" width="36" height="36" alt=""><br><a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance"><b>ComfyUI LayerStyle Advance</b></a><br><sub>Image editing nodes for ComfyUI</sub></td>
<td width="576">Made BiRefNet Ultra V2 work with half precision models <a href="https://github.com/chflame163/ComfyUI_LayerStyle_Advance/pull/155">#155</a></td>
</tr>
</table>

### Security advisory

<table>
<tr>
<td width="270"><a href="https://github.com/GamehunterKaan/AutoPWN-Suite/security/advisories/GHSA-6wrr-3gr2-9f79"><b>GHSA-6wrr-3gr2-9f79</b></a><br><sub>AutoPWN Suite, severity: medium</sub></td>
<td width="576">I reported that a scanned web server could end the whole scan with one <code>Content-Type</code> header. Fixed in 2.12.0.</td>
</tr>
</table>

</details>

<details open>
<summary><b>My Projects</b></summary>
<br>

<table>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/Nessus-Vulnerability-Dashboard"><b>Nessus Vulnerability Dashboard</b></a><br>A <b>Python and Streamlit</b> dashboard that turns Nessus scan results into clear views by CVSS severity and time range, making remediation progress easier to track and communicate.</td>
<td width="423" valign="top"><a href="https://github.com/and910805/mini-edr"><b>mini-edr</b></a><br>Runtime threat detection for Linux containers with <b>eBPF and Go</b>, mapped to MITRE ATT&amp;CK.</td>
</tr>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/eventlens"><b>EventLens</b></a><br>A local Windows event log investigation tool. Go from a suspicious sign-in to the exact records behind it.</td>
<td width="423" valign="top"><a href="https://github.com/and910805/cve-repro-2026"><b>2026 CVE labs</b></a><br>Docker labs that reproduce CVEs published in 2026, with vulnerable and patched versions side by side.</td>
</tr>
<tr>
<td width="423" valign="top"><a href="https://github.com/and910805/APT29"><b>APT29 simulation</b></a><br>A controlled attack path based on <b>APT29 techniques</b>, covering credential access, lateral movement and persistence, for validating detection rules and practising incident response.</td>
<td width="423" valign="top"><a href="https://github.com/and910805/MLSecOps-Toolkit"><b>Adversarial AI research</b></a><br>Uses the <b>Adversarial Robustness Toolbox</b> to generate adversarial samples, evaluate model resilience and explore practical mitigations.</td>
</tr>
</table>

</details>

<details open>
<summary><b>Milestones</b></summary>
<br>

- **EC-Council CEH Master**, ranked **#2 worldwide in March 2026** on the [EC-Council Global Ethical Hacking Leaderboard](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png).
- Completed the **2025 iThome Ironman** challenge with a cybersecurity series.
- Ranked in the **top 2.3%** of Taiwan's CPE programming examination.
- Participated in **AIS3 EOF**, AIS3 Club, and NCPC; served as a university cybersecurity club leader and instructor.
- Contributed to a research paper presented at **TANET & NCS 2023**.

</details>

<details>
<summary><b>Certificates and badges</b></summary>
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
<summary><b>What I Work With</b></summary>
<br>

- **Vulnerability research:** analyze and validate vulnerabilities, coordinate remediation, and support responsible CVE disclosure.
- **Security operations:** monitor and manage firewall, EDR, AV, Exchange and security events; improve detection and response workflows.
- **Security governance:** support ISO 27001 and ISMS operations, including risk assessments, audits, policies and remediation tracking.
- **Attack-informed defense:** apply MITRE ATT&CK, vulnerability scanning and controlled attack simulations to strengthen defensive controls.

<table>
<tr><td width="150"><b>Security</b></td><td width="696"><code>Vulnerability&nbsp;Management</code> <code>CVE&nbsp;Coordination</code> <code>MITRE&nbsp;ATT&amp;CK</code> <code>EDR</code> <code>SIEM</code> <code>ISO&nbsp;27001&nbsp;/&nbsp;ISMS</code> <code>Nessus</code> <code>OpenVAS</code> <code>OWASP&nbsp;ZAP</code> <code>Nmap</code> <code>Wireshark</code> <code>Metasploit</code> <code>Kali&nbsp;Linux</code></td></tr>
<tr><td width="150"><b>Development</b></td><td width="696"><code>Python</code> <code>Streamlit</code> <code>Shell</code> <code>JavaScript</code> <code>TypeScript</code> <code>React</code> <code>HTML</code> <code>CSS</code></td></tr>
<tr><td width="150"><b>Platforms</b></td><td width="696"><code>Microsoft&nbsp;Azure</code> <code>Microsoft&nbsp;365</code> <code>Docker</code> <code>Git</code> <code>GitHub</code> <code>Linux</code> <code>Windows</code></td></tr>
</table>

</details>

<details>
<summary><b>GitHub Activity</b></summary>
<br>

<img width="100%" alt="GitHub contribution overview" src="./profile-summary-card-output/2077/0-profile-details.svg">

<img width="49%" alt="Top languages by repository" src="./profile-summary-card-output/2077/1-repos-per-language.svg"> <img width="49%" alt="Top languages by commit" src="./profile-summary-card-output/2077/2-most-commit-language.svg">
<img width="49%" alt="GitHub statistics" src="./profile-summary-card-output/2077/3-stats.svg"> <img width="49%" alt="Commit time in UTC+8" src="./profile-summary-card-output/2077/4-productive-time.svg">

<sub>Generated daily from public GitHub activity, time zone Asia/Taipei (UTC+8)</sub>

</details>
