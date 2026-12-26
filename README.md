<img src="./banner.svg" width="100%" alt="Eric Zhuang (莊冠霖) · Cybersecurity Engineer">

**English** · [繁體中文](./README.zh-TW.md)　/　[Portfolio](https://kuanlin.online/) · [Email](mailto:goole910805@gmail.com)

I’m Eric, a security engineer working on product security and CVE coordination. I build tools that help analysts trace an alert back to the original event and track what changed after a fix.

**What happens to the events after a damaged record?** In one Windows event log, the parser stopped at 335 records. [My change to Hayabusa EVTX](https://github.com/Yamato-Security/hayabusa-evtx/pull/106) let it continue through the same chunk and return **449 records**. It still reported the damaged record as an error.

## Selected projects

| Project | What you can try |
| --- | --- |
| [EventLens](https://github.com/and910805/eventlens) · Go | Open a synthetic Windows sign-in case and trace a finding back to its timestamps, host and record IDs. [See the evidence view](https://github.com/and910805/eventlens/blob/main/docs/screenshots/eventlens-windows-demo.png) |
| [mini-edr](https://github.com/and910805/mini-edr) · Go and eBPF | Follow a Linux container alert through its process ancestry to the service that started it. [Read an event](https://github.com/and910805/mini-edr/blob/main/docs/events.md) |
| [Nessus Vulnerability Dashboard](https://github.com/and910805/Nessus-Vulnerability-Dashboard) · Python and Streamlit | Compare daily snapshots, estimate which fixes would reduce exposure most and check later scans against the plan. [See the comparison](https://github.com/and910805/Nessus-Vulnerability-Dashboard/blob/mainer/docs/screenshots/what-if-desktop.png) |

## More merged contributions

- [Hayabusa #2014](https://github.com/Yamato-Security/hayabusa/pull/2014) · I added `--timestamp-check` to flag gaps of at least one second between the record header and the event timestamp.
- [OpenCTI Connectors #9199](https://github.com/OpenCTI-Platform/connectors/pull/9199) · I fixed an MWDB import bug that dropped command-and-control URLs when observables were enabled.
- [ingestr #1597](https://github.com/bruin-data/ingestr/pull/1597) · I fixed an import path where PostgreSQL decimal arrays could silently turn `1.23` into `1`.

[Browse my merged pull requests in other projects](https://github.com/search?q=is%3Apr+is%3Amerged+author%3Aand910805+-user%3Aand910805&type=pullrequests)

## Field notes

[Why did a download site start returning HTTP 500?](https://github.com/and910805/incident-response-lab-notes/blob/mainer/labs/02-s3-download-outage.md) In this classroom exercise, I used CloudTrail and deployment logs to trace an S3 object overwrite and identify which questions about data exposure remained open. Written in Traditional Chinese.

[2025 iThome Ironman series](https://ithelp.ithome.com.tw/users/20171891/ironman/8352) · [Incident response exercises](https://github.com/and910805/incident-response-lab-notes) · [Windows productivity tools](https://github.com/and910805/QuotaDock)

<details>
<summary>Certification and background</summary>

I’ve worked in enterprise security operations, endpoint detection and ISO 27001 implementation. I also taught cybersecurity in a university club.

**CEH Master** · [Ranked second on EC-Council’s March 2026 leaderboard](https://cdn.eccouncil.org/wp-content/uploads/2026/07/02102621/ethical-hacking-leaderboard-march-2026-scaled.png)

<img src="./ECC-CEHMaster-Certificate.png" width="680" alt="EC-Council CEH Master certificate">

</details>
