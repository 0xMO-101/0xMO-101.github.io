---
title: "Active Directory basics: domains, GPOs and authentication"
summary: "Revision notes on Windows domains: AD DS objects, OUs, Group Policy, Kerberos vs NetNTLM, and how trees, forests and trusts fit together."
date: 2026-12-17
category: "Operating Systems"
tags: ["Active Directory", "Windows Domain", "GPO", "Kerberos", "NetNTLM"]
related: ["active-directory-basics", "windows-fundamentals-1"]
order: 8
---

## The core idea

A **Windows domain** is a group of users, computers and other objects managed centrally by a domain controller running **Active Directory Domain Services (AD DS)**. Instead of configuring every laptop and account by hand, an administrator creates objects once in AD and the domain applies that identity and policy across the network.

Objects you meet first: **users, computers and security groups**. Organisational Units (**OUs**) are containers used less for "where things live" and more for **delegating administration and linking policy**.

## Group Policy Objects (GPOs)

A GPO is a collection of settings applied to users and/or computers in a linked OU or domain. Key points:

- GPOs are created under **Group Policy Objects** and then **linked** to a domain or OU.
- A GPO linked to an OU applies to that OU and its child OUs.
- **Security filtering** can narrow which users or computers receive it (by default, Authenticated Users).
- GPOs are distributed through the **SYSVOL** share on domain controllers (`\\domain\SYSVOL`, backed by `C:\Windows\SYSVOL\sysvol\`).
- Changes replicate periodically; on a client `gpupdate /force` asks for an immediate refresh.
- Typical uses: password policy, blocking Control Panel for non-IT users, restricting removable media or configuring screen locks.

## Two authentication methods

| | **Kerberos** | **NetNTLM** |
| --- | --- | --- |
| Default in | Modern Windows domains | Legacy / workgroup-style challenge-response |
| Mechanism | Ticket-based: the Key Distribution Center issues a **Ticket Granting Ticket (TGT)**, then service tickets | The server sends a random challenge; the client responds using its NTLM password hash; the DC verifies |
| Key point | The TGT is encrypted with the `krbtgt` hash and proves prior authentication without resending the password | Challenge-response avoids sending the password, but NTLM hashes are a high-value target |

## Trees, forests and trusts

- A **tree** is a set of domains sharing the same namespace (`thm.local`, `corp.thm.local`, …).
- A **forest** is a collection of trees (different namespaces) sharing the same schema and configuration.
- A **trust relationship** lets users from one domain be recognised in another. A one-way trust lets users from the trusted domain access resources in the trusting domain; the access direction is the reverse of the trust direction. Joining domains into a tree/forest normally creates two-way trusts. A trust enables authorisation — it does not automatically grant access to everything.

## Where this shows up

- [Active Directory Basics](/writeups/active-directory-basics/) — full walkthrough with screenshots
- [Windows Fundamentals 1](/writeups/windows-fundamentals-1/) — local users, profiles, permissions and UAC
