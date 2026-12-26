<img src="./banner.svg" width="100%" alt="Eric Zhuang (莊冠霖) · Cybersecurity Engineer">

**English** · [繁體中文](./README.zh-TW.md)　/　[Portfolio](https://kuanlin.online/) · [Email](mailto:goole910805@gmail.com)

I’m Eric, a security engineer working on product security and CVE coordination. I build tools that help analysts trace an alert back to the original event and track what changed after a fix.

As of December 26, 2026, **25 public repositories** outside my account have merged [**35 of my pull requests**](https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Aand910805+-user%3Aand910805&type=pullrequests).

**What happens to the events after a damaged record?** In one Windows event log, the parser stopped at 335 records. [My change to Hayabusa EVTX](https://github.com/Yamato-Security/hayabusa-evtx/pull/106) let it continue through the same chunk and return **449 records**. It still reported the damaged record as an error.

## Selected projects

| Project | What you can try |
| --- | --- |
| [EventLens](https://github.com/and910805/eventlens) · Go | Open a synthetic Windows sign-in case and trace a finding back to its timestamps, host and record IDs. [See the evidence view](https://github.com/and910805/eventlens/blob/main/docs/screenshots/eventlens-windows-demo.png) |
| [mini-edr](https://github.com/and910805/mini-edr) · Go and eBPF | Follow a Linux container alert through its process ancestry to the service that started it. [Read an event](https://github.com/and910805/mini-edr/blob/main/docs/events.md) |
| [Nessus Vulnerability Dashboard](https://github.com/and910805/Nessus-Vulnerability-Dashboard) · Python and Streamlit | Compare daily snapshots, estimate which fixes would reduce exposure most and check later scans against the plan. [See the comparison](https://github.com/and910805/Nessus-Vulnerability-Dashboard/blob/mainer/docs/screenshots/what-if-desktop.png) |

## Selected open source contributions

- [traceml #762](https://github.com/traceopt-ai/traceml/pull/762) · A copied optimizer was still updating the original parameters. I fixed the copy and restored compatibility with PyTorch learning rate schedulers.
- [dsh-video-storyboard #113](https://github.com/SAOS-3624/dsh-video-storyboard/pull/113) · I fixed when the speech recognition service shuts down. In a test with two concurrent jobs, the longer job used to fail. Both now receive transcripts.
- [OpenCTI Connectors #9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) · I fixed an MWDB import bug that dropped command-and-control URLs when observables were enabled and added regression tests.
- [ingestr #1597](https://github.com/bruin-data/ingestr/pull/1597) · I fixed an import path where PostgreSQL decimal arrays could silently turn `1.23` into `1`.

<details>
<summary>View all 35 merged pull requests across 25 repositories</summary>

### Digital forensics and security

| Project | What changed | Merged PRs |
| --- | --- | --- |
| [Hayabusa EVTX](https://github.com/Yamato-Security/hayabusa-evtx) | Continue reading a log chunk after a damaged record and still report the error. | [#106](https://github.com/Yamato-Security/hayabusa-evtx/pull/106) |
| [Hayabusa](https://github.com/Yamato-Security/hayabusa) | Flag gaps of at least one second between the record header and event timestamps. | [#2014](https://github.com/Yamato-Security/hayabusa/pull/2014) |
| [Suzaku](https://github.com/Yamato-Security/suzaku) | Return an error for invalid options and test GeoIP enrichment in CloudTrail reports. | [#210](https://github.com/Yamato-Security/suzaku/pull/210) · [#211](https://github.com/Yamato-Security/suzaku/pull/211) |
| [Sigma to Hayabusa](https://github.com/Yamato-Security/sigma-to-hayabusa-converter) | Map field references consistently when converting process creation rules. | [#62](https://github.com/Yamato-Security/sigma-to-hayabusa-converter/pull/62) |
| [iLEAPP](https://github.com/abrignoni/iLEAPP) | Stop the iOS forensics parser from looping on a malformed protobuf field. | [#3538](https://github.com/abrignoni/iLEAPP/pull/3538) |
| [ALEAPP](https://github.com/abrignoni/ALEAPP) | Apply the same decoder fix to the Android forensics parser. | [#2686](https://github.com/abrignoni/ALEAPP/pull/2686) |
| [OpenCTI Connectors](https://github.com/OpenCTI-Platform/connectors) | Keep command-and-control URLs in MWDB imports when observables are enabled. | [#9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) |
| [Regal](https://github.com/open-policy-agent/regal) | Use the same build tags for container images and release binaries. | [#2264](https://github.com/open-policy-agent/regal/pull/2264) |
| [CERT Polska · Artemis](https://github.com/CERT-Polska/Artemis) | Remove leftover task records when an analysis is deleted. | [#3798](https://github.com/CERT-Polska/Artemis/pull/3798) |
| [AutoPWN Suite](https://github.com/GamehunterKaan/AutoPWN-Suite) | Fix reporting, saved settings, input validation and error handling. | [#219](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/219) · [#222](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/222) · [#227](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/227) · [#228](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/228) · [#229](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/229) · [#230](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/230) · [#231](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/231) · [#232](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/232) · [#233](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/233) · [#234](https://github.com/GamehunterKaan/AutoPWN-Suite/pull/234) |

### Data, AI and developer tools

| Project | What changed | Merged PRs |
| --- | --- | --- |
| [traceml](https://github.com/traceopt-ai/traceml) | Restore PyTorch scheduler compatibility and keep optimizer copies independent. | [#762](https://github.com/traceopt-ai/traceml/pull/762) |
| [dsh-video-storyboard](https://github.com/SAOS-3624/dsh-video-storyboard) | Stop idle speech recognition after a job ends while protecting concurrent jobs. | [#113](https://github.com/SAOS-3624/dsh-video-storyboard/pull/113) |
| [ingestr](https://github.com/bruin-data/ingestr) | Preserve decimals when importing arrays into PostgreSQL numeric columns. | [#1597](https://github.com/bruin-data/ingestr/pull/1597) |
| [dxf-rs](https://github.com/ixmilia/dxf-rs) | Omit the default transparency value that triggered DXF validation errors. | [#115](https://github.com/ixmilia/dxf-rs/pull/115) |
| [amqplib](https://github.com/amqp-node/amqplib) | Decode non-ASCII characters in connection URLs as UTF-8. | [#882](https://github.com/amqp-node/amqplib/pull/882) |
| [Kahlan](https://github.com/kahlan/kahlan) | Fix PHP code rewriting after a comment in files with Windows line endings. | [#458](https://github.com/kahlan/kahlan/pull/458) |
| [ComfyUI LayerStyle Advance](https://github.com/chflame163/ComfyUI_LayerStyle_Advance) | Match input precision to half-precision BiRefNet Ultra V2 models. | [#155](https://github.com/chflame163/ComfyUI_LayerStyle_Advance/pull/155) |
| [anvi’o](https://github.com/merenlab/anvio) | Restore the help tooltip switch in the interactive interface. | [#2955](https://github.com/merenlab/anvio/pull/2955) |

### Applications and platforms

| Project | What changed | Merged PRs |
| --- | --- | --- |
| [Roundcube](https://github.com/roundcube/roundcubemail) | Stop parsing malformed IMAP response lengths before the parser loses its place. | [#10553](https://github.com/roundcube/roundcubemail/pull/10553) |
| [Rebecca](https://github.com/rebeccapanel/Rebecca) | Store hold deadlines in UTC and handle invalid dates consistently across databases. | [#257](https://github.com/rebeccapanel/Rebecca/pull/257) |
| [PiDeck](https://github.com/ayuayue/PiDeck) | Keep windows at their original size after restoring them on native Wayland. | [#795](https://github.com/ayuayue/PiDeck/pull/795) |
| [loa-logs](https://github.com/snoww/loa-logs) | Keep Linux installs and updates working when a release omits a required component. | [#217](https://github.com/snoww/loa-logs/pull/217) |
| [sysc-greet](https://github.com/Nomadcxx/sysc-greet) | Hide unavailable or explicitly hidden sessions from the Linux login screen. | [#166](https://github.com/Nomadcxx/sysc-greet/pull/166) |
| [ageServer](https://github.com/luskaner/ageServer) | Fix how the server reads the item checksum sent by the game client. | [#784](https://github.com/luskaner/ageServer/pull/784) |
| [MagnusBilling](https://github.com/magnussolution/magnusbilling) | Restore callback, text messaging and payment pages on PHP 8. | [#778](https://github.com/magnussolution/magnusbilling/pull/778) |

</details>

[See the latest merges on GitHub](https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Aand910805+-user%3Aand910805&type=pullrequests)

## Field notes

[Why did a download site start returning HTTP 500?](https://github.com/and910805/incident-response-lab-notes/blob/mainer/labs/02-s3-download-outage.md) In this classroom exercise, I used CloudTrail and deployment logs to trace an S3 object overwrite and identify which questions about data exposure remained open. Written in Traditional Chinese.

[2025 iThome Ironman series](https://ithelp.ithome.com.tw/users/20171891/ironman/8352) · [Incident response exercises](https://github.com/and910805/incident-response-lab-notes) · [Windows productivity tools](https://github.com/and910805/QuotaDock)

<details>
<summary>Certification and background</summary>

I’ve worked in enterprise security operations, endpoint detection and ISO 27001 implementation. I also taught cybersecurity in a university club.

**CEH Master** · [Ranked second on EC-Council’s March 2026 leaderboard](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png)

<img src="./ECC-CEHMaster-Certificate.png" width="680" alt="EC-Council CEH Master certificate">

</details>
