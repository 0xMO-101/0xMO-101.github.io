---
title: "How a SIEM turns logs into alerts"
summary: "Log sources, ingestion paths, normalization, rule conditions and what to check after an alert fires — a revision summary of the SIEM fundamentals material."
date: 2026-12-17
category: "SOC Monitoring"
tags: ["SIEM", "Log Ingestion", "Detection Rules", "Alert Investigation"]
related: ["introduction-to-siem", "log-fundamentals", "soc-fundamentals"]
order: 4
---

## Two families of log sources

- **Host-centric** — activity inside or about a host: logons, file access, process execution, registry edits, PowerShell.
- **Network-centric** — communication between hosts or to the internet: SSH, FTP, web requests, VPN, firewall, IDS/IPS and network file sharing.

## Why logs need a SIEM

| Problem without a SIEM | What the SIEM adds |
| --- | --- |
| Logs are scattered across many devices | **Centralised collection** through agents, syslog, APIs or port forwarding |
| Every source has its own format | **Parsing and normalization** into consistent fields |
| One event rarely tells the story | **Correlation** across sources and time |
| Too many events for a human to read | **Detection rules** and real-time alerting |
| Analysts need an overview | **Dashboards and reports** |

Common ingestion methods: **agent/forwarder** installed on endpoints, **syslog** from network devices and servers, **manual upload** of offline data, and **port-forwarding** to a listening collector.

## What a detection rule looks like

A rule is a logical condition over normalized fields. Two examples from the notes:

- If the log source is `WinEventLog` and `EventID = 104`, trigger an alert for **Event Log Cleared**.
- If the log source is `WinEventLog`, `EventCode = 4688` and `NewProcessName` contains `whoami`, trigger **WHOAMI command execution detected**.

Other classic patterns: several failed logons in a short window, a successful logon right after failures, unauthorised USB insertion, or a large outbound transfer.

## Investigating a triggered alert

1. Open the alert and read the events and fields that matched the rule.
2. Check the rule conditions — which field or term actually caused the match?
3. Decide whether the activity is expected in context: **false positive** → tune the rule or document the reason; **true positive** → continue investigating.
4. Next actions can include contacting the asset owner, isolating an infected host, blocking a suspicious IP or escalating to L2/L3.
5. Record what you checked. Confirm that telemetry is arriving before concluding a missing alert means there is no rule problem.

## Where this shows up

- [Introduction to SIEM](/writeups/introduction-to-siem/) — full notes with lab screenshots
- [Log Fundamentals](/writeups/log-fundamentals/) — Windows Event Logs and web access logs
- [DetectCheck project](/projects/detectcheck/) — applying this workflow in an in-progress graduation project
