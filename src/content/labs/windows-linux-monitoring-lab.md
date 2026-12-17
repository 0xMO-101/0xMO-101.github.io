---
title: "Windows & Linux monitoring home lab"
summary: "VirtualBox-based Windows and Linux VMs with Sysmon and Wazuh agents, used to practise endpoint telemetry and troubleshoot log-forwarding faults."
id: "LAB-02"
difficulty: Intermediate
time: "Self-paced lab work"
os: "Windows · Linux"
focus: ["Endpoint telemetry", "Sysmon", "Wazuh agents", "Troubleshooting"]
tools: ["VirtualBox", "Sysmon", "Wazuh", "Windows Event Logs", "Syslog"]
services: ["Windows VM", "Linux VM", "Wazuh agent", "Wazuh manager"]
status: documented
order: 2
objectives:
  - "Build isolated Windows and Linux virtual machines for monitoring practice."
  - "Deploy Sysmon and Wazuh agents and generate activity to inspect locally."
  - "Trace why an agent's events may not be arriving at the SIEM."
detection:
  - signal: "Endpoint event generated locally"
    source: "Windows Event Viewer / Sysmon log"
    note: "First confirm the event exists on the host before looking at the SIEM."
  - signal: "Agent is running and connected"
    source: "Wazuh agent service and manager logs"
    note: "Check the service, agent configuration and network reachability to the manager."
  - signal: "Event visible at the manager"
    source: "Wazuh manager / archives"
    note: "If the endpoint has the event but the manager does not, work the collection path."
---

## What I built

A self-hosted VirtualBox lab with Windows and Linux virtual machines. The Windows endpoint runs Sysmon and a Wazuh agent; Linux VMs are used for the Wazuh manager and supporting services. Snapshots are used so experiments can be rolled back.

## What I practised

- Installing and checking Sysmon and Wazuh agents on a Windows endpoint.
- Generating activity and finding the matching records in Windows Event Logs and Sysmon telemetry.
- Following the path from endpoint event → agent → manager to see where visibility is lost.
- Troubleshooting log-forwarding faults instead of assuming the SIEM or a detection rule is broken.

## Troubleshooting checklist

- Is the agent service actually running after the change or reboot?
- Does the agent configuration point at the right manager address and port?
- Can the endpoint reach the manager on the network?
- Is the event being generated on the endpoint at all?
- Is the manager receiving and archiving other events from the same agent?

This is a record of lab work, not yet a full build guide. Commands and screenshots will be added as the notes are cleaned up.
