---
title: "Firewall & IDS rule practice"
summary: "Hands-on exercises with Windows Defender Firewall, iptables/ufw and Snort: understanding rule actions, directions and rule structure, then testing against PCAPs."
id: "LAB-04"
difficulty: Beginner
time: "Self-paced lab work"
os: "Linux · Windows"
focus: ["Firewall rules", "Intrusion detection", "Snort rules"]
tools: ["Windows Defender Firewall", "iptables", "ufw", "Snort"]
services: []
status: documented
order: 4
objectives:
  - "Read and reason about firewall rule direction, action and ordering."
  - "Create and inspect rules in Windows Defender Firewall and with iptables/ufw."
  - "Understand a Snort rule and test it against captured traffic."
detection: []
---

## Firewall practice

The firewall exercises covered the rule model shared by most filtering tools:

- **Action:** allow, deny or drop the traffic.
- **Direction:** inbound to the host, outbound from the host, or forwarded through it.
- **Matching:** interface, protocol, source/destination address and port.

On Linux I practised with `iptables` and `ufw`, including default policies and simple allow/deny rules. On Windows the same ideas apply through Windows Defender Firewall profiles and custom rules.

A useful reminder from the notes: rules are evaluated in order, so a broad allow rule placed before a specific deny rule can make the deny rule useless.

## Snort practice

The IDS exercises introduced Snort's deployment modes and rule format:

- **HIDS vs NIDS** deployment and the difference between signature-based and anomaly/behaviour-based detection.
- Reading a Snort rule's **action, protocol, source/destination, ports and options**.
- Writing simple rules for specific traffic and testing them by running Snort against PCAP files.

Full notes: [Firewall Fundamentals](/writeups/firewall-fundamentals/) and [IDS Fundamentals](/writeups/ids-fundamentals/).

## Next

Write a small set of custom Snort rules for lab traffic and test both positive and negative cases.
