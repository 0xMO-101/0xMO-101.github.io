---
title: "CAPA Fundamentals"
summary: "Using Mandiant CAPA to identify capabilities in the cryptbot sample: running CAPA with different verbosity options, reading its ATT&CK/MBC mappings and capability output, and using the CAPA web explorer."
date: 2026-11-21T17:38:17.075Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Malware Analysis"
os: "Windows"
tags: ["CAPA", "Static Analysis", "Malware Analysis", "MITRE ATT&CK"]
status: "solved"
draft: false
chain: []
---

One of the challenges when analyzing potentially malicious software is that we risk our machine or environment being compromised when we run it unless we have a sandbox or a completely isolated environment where we can test all we want. Generally speaking, there are two types of analysis: dynamic analysis and static analysis. This room will focus on conducting static analysis using a tool called CAPA.

CAPA is an open-source tool developed by the Mandiant FLARE team. It is designed to **identify the capabilities** present in executable files like Portable Executables (PE), ELF binaries, .NET modules, shellcode, and even sandbox reports.

It does so by analyzing the file and applying a set of rules that describe common behaviors, allowing it to determine what the program is capable of doing, such as network communication, file manipulation, process injection, and many more.

The beauty of CAPA is that it encapsulates years of reverse engineering knowledge into an automated tool, making it accessible even to those who may not be experts in reverse engineering. This can be incredibly useful for analysts and security professionals, allowing them to quickly understand potentially malicious software's functionality without manually reverse engineering the code.

This tool is useful in malware analysis and threat hunting, where understanding a binary's capabilities is important for incident response and defensive measures.

Note that inside this VM, we have installed CAPA so you can get a feel for running the tool and experiment further with the different command parameters. Each CAPA run on this `cryptbot.bin` sample takes about 6 to 8 minutes on the attached VM.

You can keep reading while it runs, and we have also pre-processed the reports such as the following:

- `cryptbot.txt`
- `cryptbot_vv.txt`
- `cryptbot_vv.json`

We placed them under the directory `C:\Users\Administrator\Desktop\capa`. Almost all the files we will use in this room are in the said directory.

First, open a PowerShell window. Next, make sure that you are in the correct directory (`C:\Users\Administrator\Desktop\capa`). Then run `capa` or `capa.exe` and point it to the binary, and that's it!

In this example, we will use `cryptbot.bin`. The results for this file will be discussed throughout the following tasks.

After running the command, wait for the result, which takes about 6 minutes on this VM. You can continue the task while CAPA is running or stop the processing, because there are other ways to get to the results. See the command below:

<figure class="md-figure"><img src="./media/pasted-image-20261121185828.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Besides the `-h` option, which shows the parameters available with the tool, we will use the two most used options, `-v` and `-vv`. They give a more detailed result document. They only change how much detail the report shows, so each run still takes about 6 to 8 minutes on this VM. We will discuss the results of these options in the coming tasks.

|Option|Description|Sample Syntax|
|---|---|---|
|`-h` or `--help`|Show this help message and exit.|`capa -h`|
|`-v` or `--verbose`|Enable verbose result document.|`capa.exe .\cryptbot.bin -v`|
|`-vv` or `--vverbose`|Enable a very verbose result document.|`capa.exe .\cryptbot.bin -vv`|
This should be the output of the command. Keep in mind that results vary: if you run CAPA on other files, it may or may not give the same information as below.

```text
┌─────────────┬────────────────────────────────────────────────────────────────────────────────────┐
│ md5         │ 3b9d26d2e7433749f2c32edb13a2b0a2                                                   │
│ sha1        │ 969437df8f4ad08542ce8fc9831fc49a7765b7c5                                           │
│ sha256      │ ae7bc6b6f6ecb206a7b957e4bb86e0d11845c5b2d9f7a00a482bef63b567ce4c                   │
│ analysis    │ static                                                                             │
│ os          │ windows                                                                            │
│ format      │ pe                                                                                 │
│ arch        │ i386                                                                               │
│ path        │ /home/strategos/Room-CAPA/cryptbot.bin                                             │
└─────────────┴────────────────────────────────────────────────────────────────────────────────────┘
```
```text
┌──────────────────────┬───────────────────────────────────────────────────────────────────────────┐
│ ATT&CK Tactic        │ ATT&CK Technique                                                          │
├──────────────────────┼───────────────────────────────────────────────────────────────────────────┤
│ DEFENSE EVASION      │ Obfuscated Files or Information [T1027]                                   │
│                      │ Obfuscated Files or Information::Indicator Removal from Tools [T1027.005] │
│                      │ Virtualization/Sandbox Evasion::System Checks [T1497.001]                 │
│ DISCOVERY            │ File and Directory Discovery [T1083]                                      │
│ EXECUTION            │ Command and Scripting Interpreter::PowerShell [T1059.001]                 │
│                      │ Shared Modules [T1129]                                                    │
│ IMPACT               │ Resource Hijacking [T1496]                                                │
│ PERSISTENCE          │ Scheduled Task/Job::At [T1053.002]                                        │
│                      │ Scheduled Task/Job::Scheduled Task [T1053.005]                            │
└──────────────────────┴───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────┬────────────────────────────────────────────────────────────────────┐
│ MAEC Category               │ MAEC Value                                                         │
├─────────────────────────────┼────────────────────────────────────────────────────────────────────┤
│ malware-category            │ launcher                                                           │
└─────────────────────────────┴────────────────────────────────────────────────────────────────────┘
┌──────────────────────────┬──────────────────────────────────────────────────────────────────────────┐
│ MBC Objective            │ MBC Behavior                                                             │
├──────────────────────────┼──────────────────────────────────────────────────────────────────────────┤
│ ANTI-BEHAVIORAL ANALYSIS │ Virtual Machine Detection [B0009]                                        │
│ ANTI-STATIC ANALYSIS     │ Executable Code Obfuscation::Argument Obfuscation [B0032.020]            │
│                          │ Executable Code Obfuscation::Stack Strings [B0032.017]                   │
│ COMMUNICATION            │ HTTP Communication [C0002]                                               │
│                          │ HTTP Communication::Read Header [C0002.014]                              │
│ DATA                     │ Check String [C0019]                                                     │
│                          │ Encode Data::Base64 [C0026.001]                                          │
│                          │ Encode Data::XOR [C0026.002]                                             │
│ DEFENSE EVASION          │ Obfuscated Files or Information::Encoding-Standard Algorithm [E1027.m02] │
│ DISCOVERY                │ File and Directory Discovery [E1083]                                     │
│ EXECUTION                │ Command and Scripting Interpreter [E1059]                                │
│ FILE SYSTEM              │ Create Directory [C0046]                                                 │
│                          │ Delete File [C0047]                                                      │
│                          │ Read File [C0051]                                                        │
│                          │ Writes File [C0052]                                                      │
│ MEMORY                   │ Allocate Memory [C0007]                                                  │
│ PROCESS                  │ Create Process [C0017]                                                   │
└──────────────────────────┴──────────────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────┬──────────────────────────────────────────────┐
│ Capability                                           │ Namespace                                    │
├──────────────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ reference anti-VM strings                            │ anti-analysis/anti-vm/vm-detection           │
│ reference anti-VM strings targeting VMWare           │ anti-analysis/anti-vm/vm-detection           │
│ reference anti-VM strings targeting VirtualBox       │ anti-analysis/anti-vm/vm-detection           │
│ contain obfuscated stackstrings (2 matches)          │ anti-analysis/obfuscation/string/stackstring │
│ reference HTTP User-Agent string                     │ communication/http                           │
│ check HTTP status code                               │ communication/http/client                    │
│ reference Base64 string                              │ data-manipulation/encoding/base64            │
│ encode data using XOR                                │ data-manipulation/encoding/xor               │
│ contain a thread local storage (.tls) section        │ executable/pe/section/tls                    │
│ get common file path                                 │ host-interaction/file-system                 │
│ create directory                                     │ host-interaction/file-system/create          │
│ delete file                                          │ host-interaction/file-system/delete          │
│ read file on Windows (4 matches)                     │ host-interaction/file-system/read            │
│ write file on Windows (5 matches)                    │ host-interaction/file-system/write           │
│ get thread local storage value                       │ host-interaction/process                     │
│ create process on Windows                            │ host-interaction/process/create              │
│ allocate or change RWX memory                        │ host-interaction/process/inject              │
│ reference cryptocurrency strings                     │ impact/cryptocurrency                        │
│ link function at runtime on Windows (5 matches)      │ linking/runtime-linking                      │
│ parse PE header (4 matches)                          │ load-code/pe                                 │
│ resolve function by parsing PE exports (186 matches) │ load-code/pe                                 │
│ run PowerShell expression                            │ load-code/powershell/                        │
│ schedule task via at                                 │ persistence/scheduled-tasks                  │
│ schedule task via schtasks                           │ persistence/scheduled-tasks                  │
└──────────────────────────────────────────────────────┴──────────────────────────────────────────────┘
```

Since the processing takes about 6 minutes, we have also saved the result to a file named `cryptbot.txt` in `C:\Users\Administrator\Desktop\capa`. The same file is also attached to this task; click the **Download Task Files** button at the top of this task to get it.

Open another PowerShell terminal and use the `Get-Content` command to read it:

Loading the content in PowerShell gives the same output as the block above.

So, that's it! We are done!

But wait, what are those results? How can we interpret them

<figure class="md-figure"><img src="./media/pasted-image-20261121190243.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*

What command-line option would you use if you need to check what other parameters you can use with the tool? Use the shortest format.
-> `-h`

What command-line options are used to find detailed information on the malware's capabilities? Use the shortest format.
-> `-v`

What command-line options do you use to find very verbose information about the malware's capabilities? Use the shortest format.
-> `-vv`

What PowerShell command will you use to read the content of a file?
-> `Get-Content`

In the previous task, we ran CAPA against `cryptbot.bin` and saved the results. Now we'll dissect those results block by block and topic by topic.

The first block contains basic information about the file. This includes the following:

- The file's hashes: `md5`, `sha1`, and `sha256`.
- The `analysis` field tells us how CAPA performed its analysis on the file, either `static` or `dynamic`.
- The `os` field shows the operating system (OS) context for which the identified capabilities apply.
- The `format` field shows the file format, here `pe` (a Windows Portable Executable).
- The `arch` field shows the CPU architecture, here `i386` (32-bit x86).
- The `path` field shows where the analyzed file was located.

```text
┌─────────────┬────────────────────────────────────────────────────────────────────────────────────┐
│ md5         │ 3b9d26d2e7433749f2c32edb13a2b0a2                                                   │
│ sha1        │ 969437df8f4ad08542ce8fc9831fc49a7765b7c5                                           │
│ sha256      │ ae7bc6b6f6ecb206a7b957e4bb86e0d11845c5b2d9f7a00a482bef63b567ce4c                   │
│ analysis    │ static                                                                             │
│ os          │ windows                                                                            │
│ format      │ pe                                                                                 │
│ arch        │ i386                                                                               │
│ path        │ /home/strategos/Room-CAPA/cryptbot.bin                                             │
└─────────────┴────────────────────────────────────────────────────────────────────────────────────┘
```

**MITRE ATT&CK**

The MITRE ATT&CK (Adversarial Tactics, Techniques, and Common Knowledge) framework is a global knowledge base that documents the tactics and techniques threat actors use at every stage of a cyberattack. It works like a playbook of attacker methods, from gaining initial access to maintaining a presence, escalating privileges, evading defenses, moving laterally within a network, and much more.

CAPA writes each ATT&CK entry in one of the formats below. Every entry carries a technique identifier, and only some also have a sub-technique.

|Format|Sample|Explanation|
|---|---|---|
|ATT&CK Tactic::ATT&CK Technique [Technique Identifier]|`Defense Evasion::Obfuscated Files or Information [T1027]`|Defense Evasion is the ATT&CK tactic, Obfuscated Files or Information is the ATT&CK technique, and T1027 is the technique identifier.|
|ATT&CK Tactic::ATT&CK Technique::ATT&CK Sub-Technique [Technique Identifier.Sub-Technique Identifier]|`Defense Evasion::Obfuscated Files or Information::Indicator Removal from Tools [T1027.005]`|Defense Evasion is the ATT&CK tactic, Obfuscated Files or Information is the ATT&CK technique, and Indicator Removal from Tools is the ATT&CK sub-technique. T1027 is the technique identifier and 005 is the sub-technique identifier.|
In the results, CAPA puts the tactic in its own column and the technique, sub-technique, and identifier in the second column:

```text
┌──────────────────────┬───────────────────────────────────────────────────────────────────────────┐
│ ATT&CK Tactic        │ ATT&CK Technique                                                          │
├──────────────────────┼───────────────────────────────────────────────────────────────────────────┤
│ DEFENSE EVASION      │ Obfuscated Files or Information [T1027]                                   │
│                      │ Obfuscated Files or Information::Indicator Removal from Tools [T1027.005] │
│                      │ Virtualization/Sandbox Evasion::System Checks [T1497.001]                 │
│ DISCOVERY            │ File and Directory Discovery [T1083]                                      │
│ EXECUTION            │ Command and Scripting Interpreter::PowerShell [T1059.001]                 │
│                      │ Shared Modules [T1129]                                                    │
│ IMPACT               │ Resource Hijacking [T1496]                                                │
│ PERSISTENCE          │ Scheduled Task/Job::At [T1053.002]                                        │
│                      │ Scheduled Task/Job::Scheduled Task [T1053.005]                            │
└──────────────────────┴───────────────────────────────────────────────────────────────────────────┘
```

CAPA maps every matched capability that has an ATT&CK tag to the framework. This helps analysts and defenders map the file's behavior to the adversary's playbook, which can narrow down the scope of the investigation during an incident.

**MAEC**

**Malware Attribute Enumeration and Characterization** (MAEC) is a structured language for encoding and sharing information about malware. It covers a wide range of attributes, including behaviors, artifacts, and relationships between malware samples.

This gives analysts a standard way to track and analyze the details of malware. Here is the MAEC block from the `cryptbot.bin` results:
```text
┌─────────────────────────────┬────────────────────────────────────────────────────────────────────┐
│ MAEC Category               │ MAEC Value                                                         │
├─────────────────────────────┼────────────────────────────────────────────────────────────────────┤
│ malware-category            │ launcher                                                           │
└─────────────────────────────┴────────────────────────────────────────────────────────────────────┘
```

CAPA's rules use two `malware-category` values: **Downloader** and **Launcher**. Each one is set by a single rule, as the table below shows.

| MAEC Value | Description                                                                                                                                                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Launcher   | Set when the `write and execute a file` rule matches: the same function writes a file to disk and creates a process.                                                                                                      |
| Downloader | Set when the `download and write a file` rule matches: the file receives data and writes it to disk. MAEC describes a downloader as malware programmed to download and execute other files, usually more complex malware. |
When CAPA tags a file with the "**launcher**" MAEC value, the file writes something to disk and then runs it. In a real sample, that step is often part of behavior like:

- Dropping additional payloads
- Activating persistence mechanisms
- Connecting to command-and-control (C2) servers
- Executing specific functions

This is interesting! Some of these behaviors are also present in the Malware Behavior Catalog (MBC) and Capability blocks, which we will discuss in the next task.

When CAPA tags a file with the "**Downloader**" MAEC value, the file receives data and writes it to disk. That step is often part of behavior like:

- Fetching additional payloads or resources from the internet
- Pulling in updates
- Executing secondary stages
- Retrieving configuration files

*Answer the questions below*

What is the sha256 of cryptbot.bin?

<figure class="md-figure"><img src="./media/pasted-image-20261121190815.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `ae7bc6b6f6ecb206a7b957e4bb86e0d11845c5b2d9f7a00a482bef63b567ce4c`

What is the **Technique** Identifier of **Obfuscated Files or Information**?

| Format                                                 | Sample                                                     | Explanation                                                                                                                           |
| ------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| ATT&CK Tactic::ATT&CK Technique [Technique Identifier] | `Defense Evasion::Obfuscated Files or Information [T1027]` | Defense Evasion is the ATT&CK tactic, Obfuscated Files or Information is the ATT&CK technique, and T1027 is the technique identifier. |
-> `T1027`

What is the **Sub-Technique** Identifier of **Obfuscated Files or Information::Indicator Removal from Tools**?

| ATT&CK Tactic::ATT&CK Technique::ATT&CK Sub-Technique [Technique Identifier.Sub-Technique Identifier] | `Defense Evasion::Obfuscated Files or Information::Indicator Removal from Tools [T1027.005]` | Defense Evasion is the ATT&CK tactic, Obfuscated Files or Information is the ATT&CK technique, and Indicator Removal from Tools is the ATT&CK sub-technique. T1027 is the technique identifier and 005 is the sub-technique identifier. |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
-> `T1027.005`

Which MAEC value does CAPA assign to a file that **writes a file to disk and then runs it**?

CAPA's rules use two `malware-category` values: **Downloader** and **Launcher**. Each one is set by a single rule, as the table below shows.

| MAEC Value | Description                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------- |
| Launcher   | Set when the `write and execute a file` rule matches: the same function writes a file to disk and creates a process. |

-> `Launcher`

Which MAEC value does CAPA assign to a file showing behaviors such as **fetching additional payloads or resources from the internet**?

|            |                                                                                                                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Downloader | Set when the `download and write a file` rule matches: the file receives data and writes it to disk. MAEC describes a downloader as malware programmed to download and execute other files, usually more complex malware. |
-> `Downloader`

This task covers the following parts of the Malware Behavior Catalogue:

- MBC
- Objective
- Micro-Objective
- MBC Behaviors
- Micro-Behavior
- Methods

Let's move on to the next block of the CAPA output. This is the same output we got in Task 2:

```text
┌──────────────────────────┬──────────────────────────────────────────────────────────────────────────┐
│ MBC Objective            │ MBC Behavior                                                             │
├──────────────────────────┼──────────────────────────────────────────────────────────────────────────┤
│ ANTI-BEHAVIORAL ANALYSIS │ Virtual Machine Detection [B0009]                                        │
│ ANTI-STATIC ANALYSIS     │ Executable Code Obfuscation::Argument Obfuscation [B0032.020]            │
│                          │ Executable Code Obfuscation::Stack Strings [B0032.017]                   │
│ COMMUNICATION            │ HTTP Communication [C0002]                                               │
│                          │ HTTP Communication::Read Header [C0002.014]                              │
│ DATA                     │ Check String [C0019]                                                     │
│                          │ Encode Data::Base64 [C0026.001]                                          │
│                          │ Encode Data::XOR [C0026.002]                                             │
│ DEFENSE EVASION          │ Obfuscated Files or Information::Encoding-Standard Algorithm [E1027.m02] │
│ DISCOVERY                │ File and Directory Discovery [E1083]                                     │
│ EXECUTION                │ Command and Scripting Interpreter [E1059]                                │
│ FILE SYSTEM              │ Create Directory [C0046]                                                 │
│                          │ Delete File [C0047]                                                      │
│                          │ Read File [C0051]                                                        │
│                          │ Writes File [C0052]                                                      │
│ MEMORY                   │ Allocate Memory [C0007]                                                  │
│ PROCESS                  │ Create Process [C0017]                                                   │
└──────────────────────────┴──────────────────────────────────────────────────────────────────────────┘
```

We'll tackle the Malware Behavior Catalogue to better understand the block above.

**Malware Behavior Catalogue (MBC)**

MBC is designed to support malware analysis use cases such as labeling, similarity analysis, and standardized reporting. It serves as a catalog of malware objectives and behaviors.

MBC links to ATT&CK techniques where they apply and captures all behaviors and code characteristics discovered during malware analysis. Keep in mind that the names of MBC behaviors may or may not match the related ATT&CK techniques.

The information on behavior pages adds to the content on ATT&CK pages. In other words, when recording malware behaviors, MBC users will reference ATT&CK, but MBC does not duplicate ATT&CK information.

The MBC content in the output can appear in two formats:

| Format                                                   | Sample                                                                              | Explanation                                                                                                                                                              |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **OBJECTIVE**::**Behavior**::**Method** [**Identifier**] | ANTI-STATIC ANALYSIS::Executable Code Obfuscation::Argument Obfuscation [B0032.020] | **Anti-Static Analysis** is the OBJECTIVE, **Executable Code Obfuscation** is the BEHAVIOR, **Argument Obfuscation** is the METHOD, and **B0032.020** is the IDENTIFIER. |
| **OBJECTIVE**::**Behavior** [**Identifier**]             | COMMUNICATION::HTTP Communication [C0002]                                           | **COMMUNICATION** is the OBJECTIVE, **HTTP Communication** is the BEHAVIOR, and **C0002** is the IDENTIFIER.                                                             |
The difference between the two formats is that the first one contains an extra detail called METHOD, which is similar to an ATT&CK sub-technique.

We must also discuss the Objective, Behavior, and Methods to better understand this part.

**Objective**

The objectives are based on **ATT&CK tactics in the context of malware behavior**, though not all tactics are included. MBC also adds two objectives that are not in ATT&CK: Anti-Behavioral Analysis and Anti-Static Analysis.

These objectives are tailored for the malware analysis use case of **characterizing malware**. See the table below for an explanation of each.

|**Objective**|**Explanation**|
|---|---|
|**Anti-Behavioral Analysis**|Malware attempts to avoid detection by hindering behavioral analysis using tools like sandboxes or debuggers.|
|**Anti-Static Analysis**|Malware attempts to obstruct or add complexity to static analysis, making it more challenging for security professionals to identify and understand its malicious behaviors and intentions.|
|**Collection**|Malware focuses on identifying and gathering information from the targeted machine or network.|
|**Command and Control**|Malware typically establishes communication with compromised systems through various methods such as command and control servers, peer-to-peer networks, or other means. This communication allows the malware to control the compromised systems, enabling the attackers to execute commands, exfiltrate data, or carry out other malicious activities.|
|**Credential Access**|Malware aims to steal account credentials, such as usernames and passwords.|
|**Defense Evasion**|Malware aims to bypass and circumvent the various detection and security mechanisms present within the system to avoid being detected or mitigated.|
|**Discovery**|Malware seeks to collect detailed information about the configuration and setup of the system or network environment, including hardware, software, and network infrastructure.|
|**Execution**|Malware aims to execute commands or code on the targeted system.|
|**Exfiltration**|Malware aims to steal and extract sensitive data. This can include personal information, financial details, and any other valuable data stored on the targeted system or network.|
|**Impact**|Malware aims to manipulate, disrupt, or damage computer systems and data, leading to financial loss, privacy breaches, and system instability.|
|**Lateral Movement**|Malware seeks to spread through the network, either actively through machine access or passively, such as via malicious emails.|
|**Persistence**|Malware aims to remain on a computer system and stay operational.|
|**Privilege Escalation**|Malware seeks to gain elevated permissions or control on a computer system or network. With higher privileges, it can access sensitive information or take control of system resources for malicious purposes.|
**Micro-Objective**

Micro-objectives are associated with micro-behaviors. A micro-behavior is a low-level action exhibited by potentially malicious software that isn't necessarily malicious and may serve various objectives.

However, these behaviors are often abused by malware, and that's why CAPA might have flagged them.

|**Micro-Objective**|**Description**|
|---|---|
|**PROCESS**|Exhibiting behaviors related to processes, such as, but not limited to, Creating Process, Setting Thread Context, Terminating Process, and Checking Mutex.|
|**MEMORY**|Exhibiting behaviors such as, but not limited to, Allocating Memory, Changing Memory Protection, and Freeing Memory.|
|**COMMUNICATION**|Exhibiting behaviors related to network traffic, such as, but not limited to, DNS, FTP, HTTP, ICMP, and SMTP.|
|**DATA**|Exhibiting behaviors such as, but not limited to, checking strings, compressing, decoding, and encoding data.|
|**FILE SYSTEM**|Exhibiting behaviors that manipulate files or directories, such as creating directories and reading, writing, or deleting files.|
In the final output of CAPA, both Objective and Micro-Objective are shown under the **MBC Objective** column.

**MBC Behaviors**

The **MBC Behavior** column contains behaviors and micro-behaviors, with or without their methods, plus their identifiers. Check the [MBC Summary](https://github.com/MBCProject/mbc-markdown/blob/main/mbc_summary.md) for a listing of all MBC content.

Below is a compiled list of the behaviors in our sample and their identifiers:

| **Objective**                         | **Behavior**                          | **Identifier** | **Explanation**                                                                                                                                                                                                                                                                              |
| ------------------------------------- | ------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ANTI-BEHAVIORAL ANALYSIS              | **Virtual Machine Detection**         | **B0009**      | The malware checks to see if it is running in a virtual environment. During its system reconnaissance, the malware examines various user and system artifacts.                                                                                                                               |
| ANTI-STATIC ANALYSIS                  | **Executable Code Obfuscation**       | **B0032**      | Executable code has been intentionally obscured to prevent static code analysis. This is a specific behavior related to the executable code of a malware sample, including its data and text sections.                                                                                       |
| EXECUTION                             | **Command and Scripting Interpreter** | **E1059**      | Malware can abuse command and script interpreters to run malicious commands, scripts, or binaries. It targets built-in interpreters like `cmd.exe` or PowerShell on Windows or Bash on Unix-like systems. Attackers may also use other scripting languages like Python, Perl, or JavaScript. |
| DISCOVERY                             | **File and Directory Discovery**      | **E1083**      | Malware can search for specific files in particular locations by enumerating files and directories.                                                                                                                                                                                          |
| ANTI-STATIC ANALYSIS, DEFENSE EVASION | **Obfuscated Files or Information**   | **E1027**      | Malware can obfuscate files or information by encoding, encrypting, or otherwise making them hard to analyze. The malware sample itself can also be encoded or encrypted.                                                                                                                    |
**Micro-Behavior**

The term "low-level behaviors" in malware analysis refers to actions exhibited by malware that aren't necessarily malicious and may serve various objectives. MBC captures these behaviors as "micro-behaviors" because they're often noted during malware analysis.

Examples of such low-level behaviors include creating a TCP socket and checking a string for some condition. Keep in mind that just because a behavior is low-level does not mean it is harmless, as it may still be part of a larger malicious scheme.

| **Micro-Objective** | **Micro-Behavior**     | **Identifier** | **Explanation**                                                                                                                   |
| ------------------- | ---------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| MEMORY              | **Allocate Memory**    | **C0007**      | Malware frequently uses memory allocation as part of its strategy to unpack itself and execute its malicious activities.          |
| PROCESS             | **Create Process**     | **C0017**      | Malware creates a process, for example via WMI or shellcode. It can also create a suspended process.                              |
| COMMUNICATION       | **HTTP Communication** | **C0002**      | Malware is capable of initiating HTTP communications.                                                                             |
| DATA                | **Check String**       | **C0019**      | Malware can inspect a string to identify specific characteristics, such as ASCII content, credit card numbers, and string length. |
| DATA                | **Encode Data**        | **C0026**      | Malware has the capability to encode data using base64 and XOR.                                                                   |
| FILE SYSTEM         | **Create Directory**   | **C0046**      | Malware can create a directory.                                                                                                   |
| FILE SYSTEM         | **Delete File**        | **C0047**      | Malware has the capability to delete a file.                                                                                      |
| FILE SYSTEM         | **Read File**          | **C0051**      | Malware can read a file.                                                                                                          |
| FILE SYSTEM         | **Writes File**        | **C0052**      | Malware has the capability to write to a file.                                                                                    |
Note that in the final output of CAPA, both Behavior and Micro-Behavior are shown under the **MBC Behavior** column.

**Methods**

Lastly, let's check the **METHODS**. Below are the methods included in the results from our sample. Methods are tied to behaviors, so to see all the methods of a behavior or micro-behavior, check its own page in MBC.

|**Behavior**|**Method or Sub-Technique**|**Identifier**|**Explanation**|
|---|---|---|---|
|Executable Code Obfuscation|**Argument Obfuscation**|B0032.020|Simple number or string arguments to API calls are calculated at runtime, making analysis more difficult.|
|Executable Code Obfuscation|**Stack Strings**|B0032.017|Build and decrypt strings on the stack at each use, then discard to avoid obvious references.|
|HTTP Communication|**Read Header**|C0002.014|HTTP read header.|
|Encode Data|**Base64**|C0026.001|Malware may encode data using Base64.|
|Encode Data|**XOR**|C0026.002|Malware may use XOR to encode data.|
|Obfuscated Files or Information|**Encoding-Standard Algorithm**|E1027.m02|A standard algorithm (for example, base64) is used to encode a malware sample, file, or other information.|

Now that we have a good overview of the MBC content, we should be able to explain the results of our sample. Let's do a quick recap using one of the results:
```text
┌─────────────────────────────┬──────────────────────────────────┐
│ MBC Objective               │ MBC Behavior                     │
├─────────────────────────────┼──────────────────────────────────┤
│ DATA                        │ Encode Data::Base64 [C0026.001]  │
└─────────────────────────────┴──────────────────────────────────┘
```

Here's the explanation for the above result:

|**Label**|**Value**|**Explanation**|
|---|---|---|
|MBC Objective|**DATA**|Exhibiting behaviors such as, but not limited to, checking strings, compressing, decoding, and encoding data.|
|MBC Behavior|**Encode Data**|Malware has the capability to encode data using base64 and XOR.|
|Method|**Base64**|Malware may encode data using Base64.|
|Identifier|**C0026.001**|The identifier's letter relays information about the entry: **B** is an MBC behavior, **C** is a micro-behavior, and **E** is an ATT&CK technique enhanced with malware-specific details. It also serves as a tag.|

*Answer the questions below*

What serves as a catalogue of malware objectives and behaviors?
-> `Malware Behaviour Catalogue`

Which field is based on ATT&CK tactics in the context of malware behavior?
-> `Objective`

What is the Identifier of "**Create Process**" micro-behavior?
-> `C0017`

What is the behavior with an Identifier of **B0009**?
-> `Virtual Machine Detection`

Malware can be used to obfuscate data using base64 and XOR. What is the related **micro-behavior** for this?
-> `Encode Data`

Which micro-behavior refers to "**Malware is capable of initiating HTTP communications**"?
-> `HTTP Communication`

We will divide the discussion into two main topics: Capability and Namespace. This task covers the Namespace column, and Task 6 covers the Capability column.

Each row pairs a capability, which is the name of the rule that matched, with its namespace. The namespace is a path: its first part is the Top-Level Namespace (TLN), and the rest narrows it down to a specific group inside that TLN.

Take the first row as an example:

| Part       | Sample                    | Explanation                  |
| ---------- | ------------------------- | ---------------------------- |
| Capability | reference anti-VM strings | The capability, or rule name |
| TLN        | anti-analysis             | The Top-Level Namespace      |
| Namespace  | anti-vm/vm-detection      | The namespace inside the TLN |

**Namespaces**

CAPA uses namespaces to group rules with the same purpose. The table below lists the top-level namespaces in the capa rules repository.

|Top-Level Namespace (TLN)|Explanation|
|---|---|
|anti-analysis|Contains rules that detect behaviors malware uses to evade analysis. These behaviors include obfuscation, packing, and anti-debugging techniques.|
|collection|Contains rules for data that malware may enumerate and collect for exfiltration or other purposes. Think of it as the "data-gathering" side of malware behavior.|
|communication|Contains rules for the different ways malware communicates. This covers how malware interacts with networks, such as HTTP and TCP traffic, sending and receiving data, and command and control (C2) communication.|
|compiler|Contains rules that recognize the build environment or compiler used to create an executable, such as MSVC, Delphi, or AutoIt. They work as a "signature" of how the program was built.|
|data-manipulation|Contains rules for how a program transforms data, such as encryption, hashing, and encoding. Think of it as the "data transformation" side of malware behavior.|
|executable|Contains rules for the attributes of executable files. These attributes include PE sections or debug info associated with the executable.|
|host-interaction|Contains rules for how a program accesses or changes resources on the host system. This covers files and directories (reading, writing, creating, and deleting them), processes, the Registry, services, and more.|
|impact|Contains rules for the end goal of a program and the harm it can cause. Examples include deleting volume shadow copies, wiping the disk, and the cryptocurrency strings found in our sample.|
|internal|Contains rules used internally by CAPA to guide its analysis. These rules aren't meant for direct use by analysts or for reporting.|
|lib|Contains library rules, the building blocks used to create other rules. CAPA doesn't show these rules as results.|
|linking|Contains rules that detect how a program links to external code. Malware often depends on external libraries (such as OpenSSL or Zlib) to carry out specific tasks, or resolves functions at runtime, and detecting these dependencies helps analysts understand the malware's capabilities.|
|load-code|Contains rules for loading or running code while the program executes, such as an embedded PE file, shellcode, .NET code, or PowerShell. In our sample, "parse PE header" and "run PowerShell expression" fall under this TLN.|
|malware-family|Contains rules for behaviors linked to particular malware families or groups. It identifies the distinct characteristics or "signatures" of known malware families, allowing for more accurate detection and classification.|
|nursery|A staging ground for rules that are not quite polished yet.|
|persistence|Contains rules for behaviors associated with maintaining access or persistence within a compromised system. This namespace focuses on how malware can establish and maintain a presence within a compromised environment, allowing it to carry out malicious activities over an extended period.|
|runtime|Contains rules that identify the language runtime or platform the program runs on, such as the .NET platform or Go.|
|targeting|Contains rules for programs that give special handling to specific systems, such as ATMs.|

Let's see how this works by checking the table below.

|Top-Level Namespace (TLN)|Namespaces|Rule YAML File|Explanation|
|---|---|---|---|
|anti-analysis|anti-vm/vm-detection|`reference-anti-vm-strings-targeting-virtualbox.yml`, `reference-anti-vm-strings-targeting-virtualpc.yml`|The anti-vm/vm-detection namespace contains rules to detect virtual machine (VM) environments. These rules look for strings that malware commonly uses to detect a VM, such as VMware driver names, VMware Tools registry keys, or the `vmtoolsd.exe` process.|
|anti-analysis|obfuscation|`obfuscated-with-dotfuscator.yml`, `obfuscated-with-smartassembly.yml`|Malware often uses obfuscation to make analysis more difficult and to conceal the true purpose of its code and strings. The obfuscation namespace holds rules for known obfuscators, such as the .NET obfuscators Dotfuscator and SmartAssembly, and the `string/stackstring` namespace for strings built on the stack. Packing and anti-debugging tricks have their own namespaces under anti-analysis (`packer` and `anti-debugging`).|

For this example, we only used **anti-analysis** as the TLN. Under this TLN, we have grouped namespaces, such as **anti-vm/vm-detection** and **obfuscation**.

Each namespace holds a group of rules, and each rule is its own YAML file. For anti-vm/vm-detection, these rules include:

- `reference-anti-vm-strings-targeting-virtualbox.yml`
- `reference-anti-vm-strings-targeting-virtualpc.yml`

The same goes for the obfuscation namespace, which groups rules such as:

- `obfuscated-with-dotfuscator.yml`
- `obfuscated-with-smartassembly.yml`

Both namespaces still sit under the anti-analysis TLN. The illustration below shows this structure:

<figure class="md-figure"><img src="./media/pasted-image-20261121192835.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*

Which top-level Namespace contains a set of rules specifically designed to detect behaviors, including obfuscation, packing, and anti-debugging techniques exhibited by malware to evade analysis?
-> `anti-analysis`

Which namespace contains rules to detect virtual machine (VM) environments? Note that this is not the TLN or Top-Level Namespace.
-> `anti-vm/vm-detection`

Which Top-Level Namespace contains rules related to behaviors associated with maintaining access or persistence within a compromised system? This namespace is focused on understanding how malware can establish and maintain a presence within a compromised environment, allowing it to persist and carry out malicious activities over an extended period.
-> ``persistence``

Which namespace under anti-analysis holds rules for known obfuscators such as Dotfuscator and SmartAssembly?
-> ``obfuscation``

Which Top-Level Namespace is a staging ground for rules that are not quite polished?
-> ``Nursery``

This task continues the discussion from the previous task, this time focusing on the Capability column.

**Capability**

Below is a table with each **Capability and its related TLN, namespace, and the rule** YAML file. Please have a good look.

|Capability|Top-Level Namespace (TLN)|Namespace|Rule YAML File|Notes|
|---|---|---|---|---|
|reference anti-VM strings|[anti-analysis](https://github.com/mandiant/capa-rules/tree/v7.2.0/anti-analysis)|`anti-vm/vm-detection`|`reference-anti-vm-strings.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/anti-analysis/anti-vm/vm-detection).|
|reference anti-VM strings targeting VMWare|anti-analysis|`anti-vm/vm-detection`|`reference-anti-vm-strings-targeting-vmware.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/anti-analysis/anti-vm/vm-detection).|
|reference anti-VM strings targeting VirtualBox|anti-analysis|`anti-vm/vm-detection`|`reference-anti-vm-strings-targeting-virtualbox.yml`|You may check the TLN (Top-Level Namespace) for more rules.|
|reference HTTP User-Agent string|[communication](https://github.com/mandiant/capa-rules/tree/v7.2.0/communication)|`http`|`reference-http-user-agent-string.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/communication/http).|
|check HTTP status code|communication|`http/client`|`check-http-status-code.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/communication/http/client).|
|reference Base64 string|[data-manipulation](https://github.com/mandiant/capa-rules/tree/v7.2.0/data-manipulation)|`encoding/base64`|`reference-base64-string.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/data-manipulation/encoding/base64).|
|encode data using XOR|data-manipulation|`encoding/xor`|`encode-data-using-xor.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/data-manipulation/encoding/xor).|
|contain a thread local storage (.tls) section|[executable](https://github.com/mandiant/capa-rules/tree/v7.2.0/executable)|`pe/section/tls`|`contain-a-thread-local-storage-tls-section.yml`|You may check the TLN (Top-Level Namespace) for more rules.|
|get common file path|[host-interaction](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction)|`file-system`|`get-common-file-path.yml`|You may check the TLN (Top-Level Namespace) for more rules.|
|create directory|host-interaction|`file-system/create`|`create-directory.yml`|You may check the TLN (Top-Level Namespace) for more rules.|
|delete file|host-interaction|`file-system/delete`|`delete-file.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction/file-system/delete).|
|read file on Windows|host-interaction|`file-system/read`|`read-file-on-windows.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction/file-system/read).|
|write file on Windows|host-interaction|`file-system/write`|`write-file-on-windows.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction/file-system/write).|
|get thread local storage value|host-interaction|`process`|`get-thread-local-storage-value.yml`|This rule is found under the TLN [nursery](https://github.com/mandiant/capa-rules/tree/v7.2.0/nursery), a staging ground for unpolished rules.|
|allocate or change RWX memory|host-interaction|`process/inject`|`allocate-or-change-rwx-memory.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction/process/inject).|
|create process on Windows|host-interaction|`process/create`|`create-process-on-windows.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/host-interaction/process/create).|
|reference cryptocurrency strings|[impact](https://github.com/mandiant/capa-rules/tree/v7.2.0/impact)|`cryptocurrency`|`reference-cryptocurrency-strings.yml`|This rule is found under the TLN [nursery](https://github.com/mandiant/capa-rules/tree/v7.2.0/nursery), a staging ground for unpolished rules.|
|link function at runtime on Windows|[linking](https://github.com/mandiant/capa-rules/tree/v7.2.0/linking)|`runtime-linking`|`link-function-at-runtime-on-windows.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/linking/runtime-linking).|
|parse PE header|[load-code](https://github.com/mandiant/capa-rules/tree/v7.2.0/load-code)|`pe`|`parse-pe-header.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/load-code/pe).|
|resolve function by parsing PE exports|load-code|`pe`|`resolve-function-by-parsing-pe-exports.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/load-code/pe).|
|run PowerShell expression|load-code|`powershell`|`run-powershell-expression.yml`|To check all rules under this namespace, click [here](https://github.com/mandiant/capa-rules/tree/v7.2.0/load-code/powershell).|
|schedule task via at|[persistence](https://github.com/mandiant/capa-rules/tree/v7.2.0/persistence)|`scheduled-tasks`|`schedule-task-via-at.yml`|You may check the TLN (Top-Level Namespace) for more rules.|
|schedule task via schtasks|persistence|`scheduled-tasks`|`schedule-task-via-schtasks.yml`|You may check the TLN (Top-Level Namespace) for more rules.|

To further explain this, let's check the first capability in the table, **reference anti-VM strings**:

- The related rule file is `reference-anti-vm-strings.yml`
- It sits under the namespace `anti-vm/vm-detection`
- That namespace is under the Top-Level Namespace `anti-analysis`

This tells us that capa found strings in the file that malware commonly uses to detect a virtual machine or sandbox, using the `reference-anti-vm-strings.yml` rule. These include registry paths that reveal the BIOS or disk vendor, hypervisor names like Hyper-V and KVM, and DLL names of known sandboxes and security tools.

Malware typically does this to avoid being analyzed: if it sees it's running in a VM, it can stop or hide what it really does. That is why capa flagged this one.

Let's have another example and look at **schedule task via schtasks**:

- The related rule file is `schedule-task-via-schtasks.yml`
- It sits under the namespace `scheduled-tasks`
- That namespace is under the Top-Level Namespace `persistence`

This tells us that capa identified behaviors related to scheduled tasks within the Windows operating system. The rule matches a function that creates a process and references `schtasks` with `/create` (or the PowerShell `Register-ScheduledTask` command), which suggests the executable registers a scheduled task to maintain persistence.

Hold on! Have you noticed something?

That's right! The Capability has the same name as its rule YAML file. The file name is the capability in lowercase, with a dash (-) in place of each space and characters like parentheses and dots removed, so **contain a thread local storage (.tls) section** becomes `contain-a-thread-local-storage-tls-section.yml`. This is simply because the Capability is the name of the rule.

Now, we want to take note of some exceptions here, where a rule file is not stored in the folder of its namespace. Take the Capability **reference cryptocurrency strings** from the table above. Its namespace says it belongs under the **impact** Top-Level Namespace, right?

However, if you go through the `impact` folders, you won't be able to find the rule. It is located under the **nursery** TLN, the staging ground for rules that are not quite polished yet. The same goes for **get thread local storage value**.

Now that we have a good overview and understanding of the Capability and Namespace contents, we should be able to explain the sample result from the previous tasks. Let's do a quick recap using one of the results:

```text
┌───────────────────────────────────────────┬───────────────────────────────────────────┐
│ Capability                                │ Namespace                                 │
├───────────────────────────────────────────┼───────────────────────────────────────────┤
│ reference Base64 string                   │ data-manipulation/encoding/base64         │
└───────────────────────────────────────────┴───────────────────────────────────────────┘
```

Here's the explanation for the above result:

|Label|Value|Explanation|
|---|---|---|
|Capability|**reference Base64 string**|The file contains the Base64 alphabet string, which suggests the malware encodes or decodes data using Base64.|
|Top-Level Namespace|`data-manipulation`|Contains rules for behaviors that transform data, such as encryption, hashing, and encoding. This can be considered the "data transformation" component of malware behavior, covering actions such as string encryption and data encoding.|
|Namespace|`encoding/base64`|This namespace contains the rules for encoding and decoding data using Base64. XOR encoding has its own namespace, `encoding/xor`.|
|Rule YAML File Matched|`reference-base64-string.yml`|Remember that the rule file is the capability's name in lowercase, with a dash (-) in place of each space.|

Knowing this information, you may say this file can use the Base64 encoding scheme!

Now we're done dissecting the results from the sample run from the previous task!

*Answer the questions below*

What **rule yaml file** was matched if the Capability or rule name is **check HTTP status code**?
-> ``check-http-status-code.yml``

What is the **name of the Capability** if the rule YAML file is `reference-anti-vm-strings.yml`?
-> ``reference anti-VM strings``

Which **TLN** or Top-Level Namespace includes the Capability or rule name **run PowerShell expression**?

<figure class="md-figure"><img src="./media/pasted-image-20261121193223.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> ``load-code``

Check the conditions inside the `check-for-windows-sandbox-via-registry.yml` rule file from this [link](https://github.com/MBCProject/capa-rules-1/blob/master/anti-analysis/anti-vm/vm-detection/check-for-windows-sandbox-via-registry.yml). What is the **value of the API** that ends in `Ex` is it looking for?

<figure class="md-figure"><img src="./media/pasted-image-20261121193256.png" alt="CAPA Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> ``RegOpenKeyEx``

Aren't you curious about what precisely within the rule was matched? Well, I am!

Here, we'll find out why the rules triggered and which conditions were involved. We'll use the parameter `-vv`, or **very verbose**, to do this.

|Option|Description|Sample Syntax|
|---|---|---|
|`-v` or `--verbose`|enable verbose result document|`capa.exe -v .\cryptbot.bin`|
|`-vv` or `--vverbose`|enable very verbose result document|`capa.exe -vv .\cryptbot.bin`|

*Answer the questions below*

Which parameter allows you to output the result of CAPA into a **.json file**?
-> `A -j`

What tool allows you to interactively explore CAPA results in your web browser?
-> ``CAPA Web Explorer``

Which feature of this CAPA Web Explorer allows you to filter options or results?
-> ``
