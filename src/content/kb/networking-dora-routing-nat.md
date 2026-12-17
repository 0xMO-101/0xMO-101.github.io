---
title: "Networking quick notes: DHCP, ARP, routing and NAT"
summary: "A one-page revision note on how a host gets an address, finds a local MAC, tests reachability and reaches other networks through routing and NAT/PAT."
date: 2026-12-17
category: "Networking"
tags: ["DHCP", "ARP", "ICMP", "Routing", "NAT/PAT"]
related: ["networking-essentials", "wireshark-basics"]
order: 1
---

## The four-step address handout

When a laptop joins a new network it needs an **IP address, subnet mask, default gateway and DNS server**. DHCP automates that configuration in four messages — **DORA**:

1. **Discover** — the client broadcasts to find a DHCP server.
2. **Offer** — a server offers an address and settings.
3. **Request** — the client asks for the offered configuration.
4. **Acknowledge** — the server confirms the lease.

Static configuration is still normal for servers; DHCP is what makes connecting phones, laptops and guest devices practical.

## ARP and ICMP

- **ARP** maps a known IPv4 address to the link-layer (MAC) address on the local network.
- **ICMP** carries diagnostics: `ping` checks reachability and round-trip time, while `traceroute` shows the router-by-router path and where replies stop.

## Routing in one sentence

A host compares the destination with its own subnet using the subnet mask. If the destination is local, ARP resolves it directly; if it is remote, the packet goes to the **default gateway**, and routers forward it hop by hop using their routing tables.

## NAT and PAT

**NAT** rewrites addresses as traffic crosses between private and public networks. **PAT** (NAT overload) lets many internal hosts share one public IP by tracking a different source port for each connection in the translation table. That is why one public address can serve a whole office or home network without exposing internal addressing directly.

## Where this shows up

- Full walkthrough with screenshots and recordings: [Networking Essentials](/writeups/networking-essentials/)
- Reading DHCP, ARP, DNS and TCP traffic in captures: [Wireshark Basics](/writeups/wireshark-basics/)
