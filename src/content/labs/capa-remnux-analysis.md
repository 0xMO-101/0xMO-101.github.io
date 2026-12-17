---
title: "CAPA & REMnux static analysis"
summary: "Static capability analysis of the cryptbot sample with Mandiant CAPA, plus a look at the REMnux toolkit for malware analysis on Linux."
id: "LAB-06"
difficulty: Intermediate
time: "Self-paced lab work"
os: "Windows sample · Linux analysis VM"
focus: ["Static analysis", "Malware capability mapping", "Analysis tooling"]
tools: ["CAPA", "REMnux", "YARA", "Volatility", "Wireshark", "INetSim"]
services: []
status: documented
order: 6
objectives:
  - "Run CAPA on a sample and choose the right verbosity for the output needed."
  - "Read CAPA's capability table and its ATT&CK / MBC mappings."
  - "Know which tools come preinstalled in REMnux and why a dedicated VM is useful."
detection: []
---

## CAPA static analysis

CAPA identifies capabilities in a binary by matching rules for known behaviours. The room used the `cryptbot.bin` sample and pre-generated reports so the focus stayed on reading the output rather than waiting on analysis runs.

| Option | What it does |
| --- | --- |
| `-h` / `--help` | Show available options |
| `-v` | Verbose result document |
| `-vv` | Very verbose result document |

Reading the output meant looking at:

- The file's hashes, format, architecture and analysis type.
- The **ATT&CK** techniques and **MBC** behaviours matched by CAPA rules.
- The capability table and namespaces — for example anti-VM checks, obfuscation, HTTP communication, file-system actions and process operations.
- The CAPA web explorer for filtering and searching results without rerunning the tool.

## REMnux notes

REMnux is a specialised Linux distribution for malware analysis. It includes tools such as Volatility, YARA, Wireshark, oledump and INetSim, giving an analyst a ready sandbox-like environment without installing each tool by hand.

## Scope and status

The analysis in the room was **static** — the sample was not detonated in this exercise, and the room's results were pre-processed for the attached VM. FlareVM notes are still empty (see the placeholder [FlareVM writeup](/writeups/flarevm/)), so no FlareVM experiment is documented here yet.

Full writeups: [CAPA Fundamentals](/writeups/capa-fundamentals/) and [REMnux](/writeups/remnux/).
