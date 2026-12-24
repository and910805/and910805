![Eric Zhuang — Cybersecurity Engineer](https://capsule-render.vercel.app/api?type=waving&color=0:00F5A0,50:00D9F5,100:7B2FF7&height=190&section=header&text=ERIC%20ZHUANG&fontSize=46&fontColor=FFFFFF&animation=fadeIn&fontAlignY=34&desc=CYBERSECURITY%20%7C%20AUTOMATION%20%7C%20BUILDING&descAlignY=55&descSize=16)

<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=900&color=00E5C3&center=true&vCenter=true&width=760&lines=Cybersecurity+Engineer;Vulnerability+Research+%26+CVE+Coordination;Detection+%26+Response;Security+Automation+with+Python)](https://git.io/typing-svg)

![Hacker Intro](./about_me_.gif)

研究弱點、守住系統，也用程式把資安工作做得更快、更準。<br>
I investigate vulnerabilities, strengthen defenses, and automate security workflows.

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Website-00C7B7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://eric-s-dev-site.kuanlin.pro/)
[![Email](https://img.shields.io/badge/Email-Let's%20Talk-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:goole910805@gmail.com)
[![iThome](https://img.shields.io/badge/2025%20鐵人賽-完賽文章-F5A623?style=for-the-badge)](https://ithelp.ithome.com.tw/users/20171891/ironman/8352)
[![Profile Views](https://komarev.com/ghpvc/?username=and910805&label=PROFILE%20VIEWS&color=7B2FF7&style=for-the-badge)](https://github.com/and910805)

</div>

---

## About Me

```console
eric@security-lab:~$ whoami
莊冠霖 / Eric Zhuang — Cybersecurity Engineer

eric@security-lab:~$ cat focus.txt
Vulnerability Research | CVE Coordination | Detection & Response | ISMS

eric@security-lab:~$ ./build.sh
Security Automation | Dashboards | Attack Simulation | AI Security
```

我是一名資安工程師，具備弱點研究與 CVE 協調、ISO 27001／ISMS、端點偵測與回應，以及企業資安維運經驗。我習慣同時站在攻擊者與防禦者的角度思考，並用 Python 將繁瑣流程變成可重複、可追蹤的自動化工具。

I'm a cybersecurity engineer with hands-on experience in vulnerability research and CVE coordination, ISO 27001/ISMS, endpoint detection and response, and enterprise security operations. I combine an attacker's perspective with a defender's discipline—and use Python to turn repetitive work into reliable, traceable automation.


## What I Do

- **Vulnerability Research** — Analyze and validate vulnerabilities, coordinate remediation, and support responsible CVE disclosure.
- **Security Operations** — Monitor and manage Firewall, EDR, AV, Exchange, and security events; improve detection and response workflows.
- **Security Governance** — Support ISO 27001 and ISMS operations, including risk assessments, audits, policies, and remediation tracking.
- **Attack-Informed Defense** — Apply MITRE ATT&CK, vulnerability scanning, and controlled attack simulations to strengthen defensive controls.
- **Security Automation** — Build Python tools and dashboards that turn raw security data into actionable insights.

## Open Source Contributions

Features and fixes merged into open-source security projects:

| Project | What I changed | Pull request |
|---|---|---|
| [**Hayabusa**](https://github.com/Yamato-Security/hayabusa) | Add `--timestamp-check` to flag Windows events whose record header time and event time do not match | [#2014](https://github.com/Yamato-Security/hayabusa/pull/2014) |
| [**Hayabusa EVTX**](https://github.com/Yamato-Security/hayabusa-evtx) | Keep reading a Windows event log chunk after a damaged record, so the records behind it are no longer lost | [#106](https://github.com/Yamato-Security/hayabusa-evtx/pull/106) |
| [**Suzaku**](https://github.com/Yamato-Security/suzaku) | Return a non-zero exit code on rejected options and refuse empty time ranges | [#210](https://github.com/Yamato-Security/suzaku/pull/210) |
| [**Sigma to Hayabusa Converter**](https://github.com/Yamato-Security/sigma-to-hayabusa-converter) | Rename the field inside `fieldref` values, so converted Sigma rules can match Security 4688 events | [#62](https://github.com/Yamato-Security/sigma-to-hayabusa-converter/pull/62) |
| [**OpenCTI Connectors**](https://github.com/OpenCTI-Platform/connectors) | Keep MWDB URL C2 entries that were dropped when observables were enabled | [#9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) |
| [**Regal** (Open Policy Agent)](https://github.com/open-policy-agent/regal) | Build the published container images with the same build tags as the release binaries | [#2264](https://github.com/open-policy-agent/regal/pull/2264) |
| [**AutoPWN Suite**](https://github.com/GamehunterKaan/AutoPWN-Suite) | Crawl web pages in the encoding they declare when the server does not send one | [#219](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/219) |
| [**AutoPWN Suite**](https://github.com/GamehunterKaan/AutoPWN-Suite) | Read the local scan range on Windows from the exact address and its subnet mask | [#222](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/222) |
| [**AutoPWN Suite**](https://github.com/GamehunterKaan/AutoPWN-Suite) | Replay a cookie finding with the check it reports, not one suggested by the cookie's name | [#227](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/227) |
| [**AutoPWN Suite**](https://github.com/GamehunterKaan/AutoPWN-Suite) | Keep a host's ports and CVEs on the dashboard after a later web-only scan, which checks neither | [#228](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/228) |
| [**AutoPWN Suite**](https://github.com/GamehunterKaan/AutoPWN-Suite) | Continue with the remaining targets when the port scan of one target fails, and still send the report | [#229](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/229) |

[All merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+author%3Aand910805+-user%3Aand910805&type=pullrequests) · [In review](https://github.com/search?q=is%3Apr+is%3Aopen+author%3Aand910805+-user%3Aand910805&type=pullrequests)

### Security Advisories

| Advisory | What I reported | Severity |
|---|---|---|
| [**GHSA-6wrr-3gr2-9f79**](https://github.com/GamehunterKaan/AutoPWN-Suite/security/advisories/GHSA-6wrr-3gr2-9f79)<br>AutoPWN Suite | A scanned web server could end the whole scan with one `Content-Type` header. Fixed in 2.12.0. | Medium |

## Featured Work

### Nessus Vulnerability Dashboard

Built an interactive **Python + Streamlit** dashboard that transforms Nessus scan results into clear views by CVSS severity and time range, making remediation progress easier to track and communicate.

### MITRE ATT&CK — APT29 Simulation

Designed a controlled attack path based on **APT29 techniques**, covering credential access, lateral movement, and persistence to support detection-rule validation and incident-response exercises.

### Adversarial AI Security Research

Used the **Adversarial Robustness Toolbox** to generate adversarial samples, evaluate model resilience across attack vectors, and explore practical mitigation strategies.

## Milestones

- 🏆 Completed the **2025 iThome Ironman** challenge with a cybersecurity series.
- 🥈 Earned **EC-Council CEH Master** and ranked **#2 worldwide in March 2026** on the [EC-Council Global Ethical Hacking Leaderboard – March 2026](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png).
- 💻 Ranked in the **top 2.3%** of Taiwan's CPE programming examination.
- 🎓 Participated in **AIS3 EOF**, AIS3 Club, and NCPC; served as a university cybersecurity club leader and instructor.
- 📄 Contributed to a research paper presented at **TANET & NCS 2023**.

## Tech Stack

### Security

![Vulnerability Management](https://img.shields.io/badge/Vulnerability_Management-8B0000?style=flat-square)
![CVE](https://img.shields.io/badge/CVE-Coordination-7D3C98?style=flat-square)
![EDR](https://img.shields.io/badge/EDR-Detection_%26_Response-0B5394?style=flat-square)
![SIEM](https://img.shields.io/badge/SIEM-Log_Analysis-134F5C?style=flat-square)
![ISO 27001](https://img.shields.io/badge/ISO_27001-ISMS-2E7D32?style=flat-square)
![MITRE ATT&CK](https://img.shields.io/badge/MITRE_ATT%26CK-FF0000?style=flat-square)
![CEH](https://img.shields.io/badge/CEH-v13-C62828?style=flat-square&logo=hackaday&logoColor=white)
![Nessus](https://img.shields.io/badge/Nessus-00C176?style=flat-square)
![OWASP ZAP](https://img.shields.io/badge/OWASP_ZAP-00549E?style=flat-square&logo=owasp&logoColor=white)
![Nmap](https://img.shields.io/badge/Nmap-005C84?style=flat-square&logo=gnuprivacyguard&logoColor=white)
![Wireshark](https://img.shields.io/badge/Wireshark-1679A7?style=flat-square&logo=wireshark&logoColor=white)
![Kali Linux](https://img.shields.io/badge/Kali_Linux-557C94?style=flat-square&logo=kalilinux&logoColor=white)
![OpenVAS](https://img.shields.io/badge/OpenVAS-339933?style=flat-square&logo=securityscorecard&logoColor=white)
![Metasploit](https://img.shields.io/badge/Metasploit-000000?style=flat-square&logo=metasploit&logoColor=white)

### Development & Automation

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)
![Shell](https://img.shields.io/badge/Shell-4EAA25?style=flat-square&logo=gnubash&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

### Cloud, Platforms & Systems

![Azure](https://img.shields.io/badge/Microsoft_Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)
![Microsoft 365](https://img.shields.io/badge/Microsoft_365-D83B01?style=flat-square&logo=microsoftoffice&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
![Windows](https://img.shields.io/badge/Windows-0078D6?style=flat-square&logo=windows&logoColor=white)

## 📊 GitHub Analytics

<div align="center">

<img width="100%" alt="Eric's GitHub contribution overview" src="./profile-summary-card-output/2077/0-profile-details.svg" />

<img width="49%" alt="Top languages by repository" src="./profile-summary-card-output/2077/1-repos-per-language.svg" />
<img width="49%" alt="Top languages by commit" src="./profile-summary-card-output/2077/2-most-commit-language.svg" />

<img width="49%" alt="Eric's GitHub statistics" src="./profile-summary-card-output/2077/3-stats.svg" />
<img width="49%" alt="Eric's productive commit time in UTC+8" src="./profile-summary-card-output/2077/4-productive-time.svg" />

<sub>Generated daily from public GitHub activity · Time zone: Asia/Taipei (UTC+8)</sub>

</div>

## Certifications

<details>
<summary><strong>View certifications & badges</strong></summary>
<br>

<p align="center">
  <img width="760" alt="Cybersecurity certification" src="https://github.com/user-attachments/assets/ac86db88-8356-4637-bd00-9fb15e793a01" />
  <br><br>
  <img width="760" alt="EC-Council CEH Master Certificate" src="./ECC-CEHMaster-Certificate.png" />
  <br><br>
  <img width="180" alt="Cybersecurity badge" src="https://github.com/user-attachments/assets/22d1cb19-2d34-4d4b-9644-ef02a0e00c01" />
</p>

</details>

---

<div align="center">

### Let's build something secure—and useful.

[Portfolio](https://eric-s-dev-site.kuanlin.pro/) · [iThome](https://ithelp.ithome.com.tw/users/20171891/ironman/8352) · [Email](mailto:goole910805@gmail.com)

</div>

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:7B2FF7,50:00D9F5,100:00F5A0&height=110&section=footer)
