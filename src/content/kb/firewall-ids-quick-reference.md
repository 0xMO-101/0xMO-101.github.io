---
title: "Firewalls and IDS: rule fields and detection modes"
summary: "A side-by-side revision note: firewall types and rule components, Windows and Linux firewall practice, IDS placement/detection modes and Snort rule structure."
date: 2026-12-17
category: "Network Security"
tags: ["Firewall", "IDS", "Snort", "iptables", "ufw"]
related: ["firewall-fundamentals", "ids-fundamentals"]
order: 5
---

## Firewall types at a glance

| Type | Layer | Key idea |
| --- | --- | --- |
| **Stateless** | 3–4 | Filters each packet against rules; no memory of previous packets |
| **Stateful** | 3–4 | Keeps a state table so it can recognise and allow/deny whole connections |
| **Proxy / application gateway** | 7 | Inspects application content; can filter by content and hide internal addresses |
| **NGFW** | 3–7 | Deep packet inspection, IPS, heuristic/anomaly analysis and TLS inspection |

## Every rule answers the same questions

Source address, destination address, protocol, port, action and direction.

- **Actions:** `allow`, `deny` (block) or `forward` (send on to another segment).
- **Direction:** inbound (to the host/network), outbound (leaving it) or forward.
- **Order matters:** a broad allow or deny earlier in the list can shadow a later, more specific rule.

## Practice specifics

- **Windows Defender Firewall** — separate profiles for **Private** networks and **Guest or public** networks. A custom rule can block or allow a program, port and protocol. Test from another machine, not the same host, because traffic to itself does not traverse the firewall.
- **Linux ufw** — a simpler front-end to Netfilter/iptables. Typical operations include enabling it, setting default incoming/outgoing policies (`ufw default deny outgoing`), denying a port (`ufw deny 22/tcp`) and listing numbered rules so one can be removed.

## IDS deployment and detection

- **HIDS** runs on an individual host and sees host-level activity; **NIDS** monitors network traffic for the whole segment from a central point.
- **Signature-based** detection matches known attack patterns and misses zero-days; **anomaly-based** learns a baseline and flags deviations but produces more false positives; **hybrid** combines both.
- An IDS **detects and alerts**; it does not block traffic the way an IPS can.

## Snort quick reference

- Modes: packet sniffer, packet logger (writes PCAP), and **NIDS mode** (the main detection mode).
- Rule anatomy: `action protocol source_ip source_port -> destination_ip destination_port (options)`.
- Options include `msg` (alert message), `sid` (unique signature ID) and `rev` (revision number).
- Custom rules usually go in `local.rules`; run Snort against a capture with `-r file.pcap` and the config path (`-c`).

## Where this shows up

- [Firewall Fundamentals](/writeups/firewall-fundamentals/) — includes Windows Defender rule exercise and ufw screenshots
- [IDS Fundamentals](/writeups/ids-fundamentals/) — Snort rule creation and PCAP analysis
- [Firewall Fundamentals writeup](/writeups/firewall-fundamentals/)
- [IDS Fundamentals writeup](/writeups/ids-fundamentals/)
