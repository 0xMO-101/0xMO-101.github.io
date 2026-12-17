---
title: "DetectCheck: SIEM Detection & Telemetry Validation"
summary: "A Python-based graduation project that checks whether controlled activity produces endpoint telemetry, reaches the SIEM, and triggers the expected Wazuh alert or rule gap."
year: 2026
status: wip
stack: ["Python", "Wazuh", "Sysmon", "Windows Event Logs", "VirtualBox"]
tags: ["SIEM", "Detection Validation", "Blue Team", "Telemetry", "Graduation Project"]
featured: true
order: 1
---

## Overview

DetectCheck is my university graduation project, currently in development. It is a Python-based framework for validating security monitoring in a controlled Wazuh lab.

The goal is to tell the difference between two very different failures:

- **A telemetry or collection gap** — the activity happened, but the expected event never reached the SIEM.
- **A detection gap** — the event reached the SIEM, but no detection rule fired on it.

## Intended workflow

DetectCheck is designed to run a validation from one command:

1. Check that the lab environment is healthy.
2. Run a controlled, selected simulation scenario.
3. Confirm that the expected Windows event or Sysmon telemetry was generated on the endpoint.
4. Confirm that the Wazuh agent forwarded the relevant event and that it was archived by the SIEM.
5. Check the alert stream: a matching rule should fire, or the run is classified as a **RULE_GAP** and the missing rule is identified.
6. Record the outcome as **DETECTED** (with how long it took) or **RULE_GAP**, then repeat after remediation and compare results.

## Planned environment

The current design is centred on a Windows endpoint and an Ubuntu Server hosting Wazuh, running as virtual machines in an isolated VirtualBox lab. Endpoint telemetry is built around Windows Event Logs and Sysmon concepts.

## Current status

**In progress.** This page describes the intended scope and workflow; it does not claim that every component is implemented or validated yet. Architecture, implementation details, selected test scenarios, screenshots and evaluation results will be added after they are completed and reviewed.

## What I am practising through it

- Mapping a detection scenario from endpoint activity to SIEM ingestion and rule evaluation.
- Troubleshooting log forwarding faults rather than assuming every missed alert is a detection-rule problem.
- Writing up gaps honestly, with the evidence needed to classify them.
