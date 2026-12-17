---
title: "Traffic analysis with Wireshark"
summary: "Practical PCAP exercises: display filters, packet dissection, following streams and exporting objects to answer questions about captured traffic."
id: "LAB-03"
difficulty: Beginner
time: "Self-paced lab work"
os: "Linux"
focus: ["Packet analysis", "Display filters", "PCAP investigation"]
tools: ["Wireshark"]
services: []
status: documented
order: 3
objectives:
  - "Open, filter and navigate PCAP files in Wireshark."
  - "Use display filters and follow-stream views to reconstruct a conversation."
  - "Extract useful details and objects from captured traffic."
detection: []
---

## What I practised

Wireshark is not an IDS — it is an analyst's microscope for packets. The exercises in the Wireshark Basics room covered reading a capture rather than just collecting one:

- Loading PCAP files, merging captures and colouring packets.
- Reading the packet list, details and bytes panes to dissect layers.
- Using display filters such as HTTP, DNS and TCP expressions to narrow traffic.
- Following TCP/UDP streams and HTTP objects to reconstruct what happened.
- Using Expert Info and packet comments to spot retransmissions or other anomalies.

## Useful patterns

| Goal | Filter / action |
| --- | --- |
| Only HTTP traffic | `http` |
| DNS queries | `dns` |
| Traffic to or from one host | `ip.addr == 10.10.10.10` |
| Follow a conversation | Right-click a packet → Follow → TCP/UDP Stream |
| Rebuild a downloaded file | File → Export Objects → HTTP |
| Check for anomalies | Analyze → Expert Information |

Full walkthrough with screenshots and screen recordings: [Wireshark Basics writeup](/writeups/wireshark-basics/).

## Next

Apply the same filters to a capture generated in the home lab and write a short incident-style timeline from the results.
