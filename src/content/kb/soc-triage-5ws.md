---
title: "SOC alert triage and the 5 Ws"
summary: "How a first-line SOC analyst turns an alert into a short, useful report: the SOC's detection/response purpose, the roles around it, and the five questions every triage note should answer."
date: 2026-12-17
category: "SOC Operations"
tags: ["SOC", "Alert Triage", "Reporting", "Blue Team"]
related: ["soc-fundamentals", "incident-response-fundamentals", "introduction-to-siem"]
order: 3
---

## What the SOC is for

A Security Operations Centre continuously monitors an organisation's network and systems to **detect** and **respond** to suspicious activity. Detection covers vulnerabilities, unauthorised activity, policy violations and intrusions. Response supports incident handling: limiting impact and finding the root cause.

A mature SOC rests on three pillars: **People, Process and Technology**. Tools such as SIEM, EDR and firewalls generate and centralise the data, but analysts still decide what matters and what to do about it.

## Where a Level 1 analyst sits

- **L1 analyst** — first responder: alert triage, deciding whether a detection is harmful, and reporting it through the right channel.
- **L2 analyst** — deeper investigation and correlation across multiple data sources.
- **L3 analyst** — proactive threat hunting, support for incident response, containment/eradication/recovery for critical incidents.
- **Detection engineer** — builds and tunes the detection rules behind alerts.
- **Security engineer** — deploys and maintains the security platforms.
- **SOC manager** — owns process and reports security posture upwards.

## The 5 Ws

Every triage report should answer the same five questions, with evidence:

| Question | What to record |
| --- | --- |
| **What?** | The activity that triggered the alert |
| **When?** | Time of the activity |
| **Where?** | Source and destination hosts, accounts, file paths or services |
| **Who?** | The user, process or account responsible |
| **Why?** | The reason — intended activity, policy violation, malicious action or still unknown |

## From alert to decision

1. Read the alert and the rule or detection logic behind it.
2. Pull the associated events from the SIEM or log source.
3. Establish the 5 Ws and correlate with other data sources where possible.
4. Decide: **false positive** (consider tuning the rule or documenting why it matched) or **true positive** (continue investigation, escalate, contact the asset owner).
5. If malicious, follow the response path: isolate the host, block the indicator, preserve evidence and escalate as a ticket with screenshots and notes.

The report is part of the work. Someone on the next shift, or an L2 analyst, should be able to pick it up without redoing the whole investigation.

## Where this shows up

- [SOC Fundamentals](/writeups/soc-fundamentals/) — walkthrough with the 5 Ws exercised against a port-scan alert
- [Incident Response Fundamentals](/writeups/incident-response-fundamentals/) — incident types, process and techniques
- [Introduction to SIEM](/writeups/introduction-to-siem/) — how alerts are triggered and investigated
