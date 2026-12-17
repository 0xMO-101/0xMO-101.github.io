---
title: "DetectCheck validation lab"
summary: "The isolated Wazuh lab behind DetectCheck: checking lab health, running controlled activity, and tracing each event from the endpoint to the SIEM and alert stream."
id: "LAB-01"
difficulty: Intermediate
time: "Ongoing — graduation project"
os: "Windows endpoint · Linux Wazuh server"
focus: ["SIEM validation", "Endpoint telemetry", "Log forwarding", "Wazuh rules"]
tools: ["Python", "Wazuh", "Sysmon", "Windows Event Logs", "VirtualBox"]
services: ["Wazuh manager", "Wazuh agent", "Windows endpoint VM", "Ubuntu Server VM"]
status: building
order: 1
objectives:
  - "Run a controlled scenario and confirm the lab is healthy before testing."
  - "Check that the expected Windows event or Sysmon telemetry appears on the endpoint."
  - "Check that the Wazuh agent forwards the event and the SIEM archives it."
  - "Confirm whether a detection rule fires, or classify the result as a rule gap rather than a telemetry failure."
detection:
  - signal: "Controlled activity produces the expected endpoint event"
    source: "Windows Event Logs / Sysmon"
    note: "If the event is missing here, the gap is in telemetry generation — not in the SIEM rule."
  - signal: "The Wazuh agent forwards the event to the manager"
    source: "Wazuh agent → Wazuh manager"
    note: "A forwarding or collection fault must be ruled out before blaming detection logic."
  - signal: "A matching rule fires in the alert stream"
    source: "Wazuh alerts"
    note: "No alert after confirmed ingestion is recorded as RULE_GAP and the missing rule is identified."
---

## What this lab is for

This is the working environment for **DetectCheck**, my graduation project. The lab is being built to validate monitoring end to end instead of stopping at "the alert fired" or "the alert didn't fire".

## Environment

The design uses a Windows endpoint with Sysmon and a Wazuh agent, an Ubuntu Server VM hosting the Wazuh manager, and VirtualBox snapshots so a test scenario can be repeated from a clean state. It is a learning and validation lab, not a production monitoring stack.

## Validation sequence

1. Confirm the lab services and agents are healthy.
2. Run a selected, controlled simulation scenario.
3. Inspect the endpoint for the expected Windows Event Log or Sysmon record.
4. Confirm the event was forwarded and archived by the SIEM.
5. Read the alert stream: the run should be **DETECTED** by a matching rule, or recorded as **RULE_GAP** when ingestion is confirmed but no suitable rule fires.

## Why separate the failure classes

A missed alert can mean the activity never generated the right telemetry, the event never left the endpoint, or the event arrived but no rule matched. Treating all three as "detection failed" hides which part of the pipeline needs work. DetectCheck is intended to make that distinction visible from the evidence.

## Status

**Building.** The workflow above describes the design and what the lab is being used to test. Results, screenshots and implementation details will be published once they have been checked.
