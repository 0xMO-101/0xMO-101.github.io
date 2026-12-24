export interface EvidenceLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  level: string;
  summary: string;
  items: { name: string; note?: string }[];
  evidence: EvidenceLink[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'networking',
    title: 'Networking & infrastructure',
    level: 'CCNA-track coursework + labs',
    summary:
      'How traffic moves from a host to a service and where security controls sit on the path. Built through Cisco Networking Academy coursework and room labs.',
    items: [
      { name: 'OSI & TCP/IP models', note: 'Encapsulation and where each control operates' },
      { name: 'IPv4 addressing & subnetting', note: 'Including VLSM and CIDR planning' },
      { name: 'TCP & UDP', note: 'Common ports, protocols and connection behaviour' },
      { name: 'DNS & DHCP', note: 'Name resolution and the DORA address exchange' },
      { name: 'ARP & ICMP', note: 'Local address resolution, ping and traceroute' },
      { name: 'VLANs & switching', note: 'Segmentation and access/trunk fundamentals' },
      { name: 'Routing fundamentals', note: 'How packets are forwarded between networks' },
      { name: 'NAT & PAT', note: 'Translation and port tracking on a public IP' },
      { name: 'ACLs & firewall rule logic', note: 'Allow, deny, direction and ordering' },
      { name: 'IDS/IPS & VPN concepts', note: 'Detection placement and remote-access/IPsec fundamentals' },
    ],
    evidence: [
      { label: 'Networking Essentials writeup', href: '/writeups/networking-essentials/' },
      { label: 'Wireshark Basics writeup', href: '/writeups/wireshark-basics/' },
      { label: 'Firewall Fundamentals writeup', href: '/writeups/firewall-fundamentals/' },
    ],
  },
  {
    id: 'systems',
    title: 'Windows & Linux systems',
    level: 'Coursework + TryHackMe practical notes',
    summary:
      'The host side of security monitoring: where Windows records activity, how permissions and policy work, and how to work on Linux from the command line.',
    items: [
      { name: 'Windows Event Viewer & Event Logs', note: 'Application, System and Security logs' },
      { name: 'Windows file system & permissions', note: 'NTFS, users, profiles and access control' },
      { name: 'User Account Control (UAC)', note: 'How elevation prompts protect privileged actions' },
      { name: 'Windows admin tools', note: 'MSConfig, Computer Management, System Information, Registry Editor' },
      { name: 'Windows command line & PowerShell', note: 'System/network queries, pipelines and basic scripting' },
      { name: 'Active Directory basics', note: 'Users, computers, groups, OUs, GPOs, Kerberos and NetNTLM' },
      { name: 'Linux command line', note: 'File system navigation, permissions, processes, SSH' },
      { name: 'Ubuntu server & desktop administration', note: 'Service and user administration, hardening fundamentals' },
    ],
    evidence: [
      { label: 'Windows Fundamentals 1 & 2', href: '/writeups/windows-fundamentals-1/' },
      { label: 'Windows Command Line & PowerShell', href: '/writeups/windows-command-line/' },
      { label: 'Linux Fundamentals 1 & 2', href: '/writeups/linux-fundamentals/' },
      { label: 'Active Directory Basics', href: '/writeups/active-directory-basics/' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring, SIEM & detection',
    level: 'Home lab + DetectCheck (in progress)',
    summary:
      'Collecting endpoint and network telemetry, understanding how rules fire, and practising alert triage. This is the area I am developing most deeply through my graduation project.',
    items: [
      { name: 'Wazuh', note: 'Agents, decoders and rules in a home lab' },
      { name: 'Sysmon', note: 'Endpoint telemetry concepts and log collection' },
      { name: 'Windows Event Logs & Syslog', note: 'Host-centric and network-centric log sources' },
      { name: 'Log ingestion & normalization', note: 'Agent/forwarder, syslog, manual upload, port forwarding' },
      { name: 'Detection rule logic', note: 'Field-value conditions and rule tuning' },
      { name: 'Alert triage & investigation', note: 'True/false positive decisions and escalation notes' },
      { name: 'MITRE ATT&CK mapping', note: 'Connecting observable activity to adversary techniques' },
      { name: 'Detection validation workflow', note: 'Separating telemetry gaps from rule gaps (DetectCheck, building)' },
    ],
    evidence: [
      { label: 'DetectCheck project', href: '/projects/detectcheck/' },
      { label: 'DetectCheck validation lab', href: '/labs/#lab-01' },
      { label: 'Introduction to SIEM writeup', href: '/writeups/introduction-to-siem/' },
      { label: 'SOC Fundamentals writeup', href: '/writeups/soc-fundamentals/' },
    ],
  },
  {
    id: 'analysis',
    title: 'Traffic analysis & security tooling',
    level: 'Room practicals & self-study',
    summary:
      'Tools I have used in training environments to inspect traffic, test rules, run basic vulnerability scans and read static malware-analysis output.',
    items: [
      { name: 'Wireshark', note: 'PCAP navigation, display filters, streams, export objects, Expert Info' },
      { name: 'Snort', note: 'Rule format, rule creation and running against PCAP files' },
      { name: 'Windows Defender Firewall', note: 'Profiles and custom inbound/outbound rules' },
      { name: 'iptables & ufw', note: 'Linux host filtering and default policies' },
      { name: 'OpenVAS', note: 'Running a scan and reading findings by severity' },
      { name: 'CVE & CVSS', note: 'Identifiers and severity scoring ranges' },
      { name: 'CAPA', note: 'Static capability analysis and ATT&CK/MBC mappings' },
      { name: 'REMnux toolkit', note: 'Awareness of the preloaded analysis tools (Volatility, YARA, INetSim, etc.)' },
      { name: 'VirtualBox', note: 'Building isolated Windows and Linux lab VMs with snapshots' },
    ],
    evidence: [
      { label: 'Wireshark Basics', href: '/writeups/wireshark-basics/' },
      { label: 'IDS Fundamentals', href: '/writeups/ids-fundamentals/' },
      { label: 'Vulnerability Scanner Overview', href: '/writeups/vulnerability-scanner-overview/' },
      { label: 'CAPA Fundamentals', href: '/writeups/capa-fundamentals/' },
    ],
  },
  {
    id: 'scripting',
    title: 'Scripting, data & web foundations',
    level: 'University coursework & project work',
    summary:
      'Programming and data fundamentals from my degree, plus the scripting used in DetectCheck and the static tooling behind this portfolio.',
    items: [
      { name: 'Python', note: 'Coursework and the DetectCheck graduation project' },
      { name: 'SQL & MySQL', note: 'Queries, CRUD operations, clauses, functions and joins' },
      { name: 'JavaScript', note: 'Language basics, DOM integration and common obfuscation' },
      { name: 'HTML & CSS', note: 'Web page structure and styling fundamentals' },
      { name: 'PHP basics', note: 'Introductory server-side web coursework' },
      { name: 'Database fundamentals', note: 'Tables, keys, relationships and relational design' },
      { name: 'Markdown, Obsidian & static sites', note: 'Turning study notes into this Astro portfolio' },
    ],
    evidence: [
      { label: 'SQL Fundamentals', href: '/writeups/sql-fundamentals/' },
      { label: 'JavaScript Essentials', href: '/writeups/javascript-essentials/' },
      { label: 'Portfolio project', href: '/projects/portfolio-site/' },
    ],
  },
];

export interface Domain {
  title: string;
  icon: string;
  description: string;
  links: EvidenceLink[];
}

export const DOMAINS: Domain[] = [
  {
    title: 'Network Security & Infrastructure',
    icon: '⇄',
    description:
      'TCP/IP, subnetting, routing, NAT/PAT, firewalls, IDS and traffic analysis — understanding what normal traffic looks like before trying to spot abuse.',
    links: [
      { label: 'Networking notes', href: '/writeups/?category=Networking' },
      { label: 'Network Security notes', href: '/writeups/?category=Network+Security' },
    ],
  },
  {
    title: 'Systems & Endpoint Security',
    icon: '▣',
    description:
      'Windows and Linux administration, permissions, Event Logs, PowerShell and Active Directory fundamentals used in monitoring and troubleshooting.',
    links: [
      { label: 'Operating Systems notes', href: '/writeups/?category=Operating+Systems' },
      { label: 'Systems skills', href: '/skills/#systems' },
    ],
  },
  {
    title: 'SOC Monitoring & SIEM',
    icon: '◉',
    description:
      'How logs travel from endpoint to SIEM, how detection rules fire, how alerts are triaged and how to tell a collection gap from a rule gap.',
    links: [
      { label: 'SOC Operations notes', href: '/writeups/?category=SOC+Operations' },
      { label: 'DetectCheck project', href: '/projects/detectcheck/' },
    ],
  },
  {
    title: 'Vulnerability Management',
    icon: '◈',
    description:
      'Authenticated vs unauthenticated and internal vs external scanning, CVE/CVSS scoring, and reading an OpenVAS finding before remediation.',
    links: [
      { label: 'Vulnerability Scanner Overview', href: '/writeups/vulnerability-scanner-overview/' },
      { label: 'OpenVAS lab notes', href: '/labs/#lab-05' },
    ],
  },
  {
    title: 'Traffic & Malware Analysis',
    icon: '⌁',
    description:
      'Reading PCAPs in Wireshark, inspecting packets and streams, and static capability analysis with CAPA alongside the REMnux toolkit.',
    links: [
      { label: 'Wireshark Basics', href: '/writeups/wireshark-basics/' },
      { label: 'Malware Analysis notes', href: '/writeups/?category=Malware+Analysis' },
    ],
  },
  {
    title: 'Web, Data & Scripting',
    icon: '⌘',
    description:
      'Python for tooling, SQL/MySQL and JavaScript fundamentals from university coursework, and the static web stack that publishes this site.',
    links: [
      { label: 'Programming & Data notes', href: '/writeups/?category=Programming+%26+Data' },
      { label: 'Scripting skills', href: '/skills/#scripting' },
    ],
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  status: 'earned' | 'exam-pending' | 'in-progress';
  statusLabel: string;
  credential: string;
  summary: string;
  detail: string[];
  honestNote: string;
  certificateHref?: string;
  verificationHref?: string;
  verificationLabel?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cisco-ccna-track',
    title: 'CCNA-track coursework',
    issuer: 'Cisco Networking Academy',
    status: 'earned',
    statusLabel: 'Course credential earned',
    credential: 'Course certificate / badge',
    summary:
      'Completed the Cisco Networking Academy CCNA-track coursework covering network fundamentals, routing and switching.',
    detail: [
      'Coursework completed and the Networks course certificate/badge earned.',
      'Grounds the networking and subnetting notes in my Writeups archive.',
      'Covers networking fundamentals, routing and switching concepts.',
    ],
    honestNote:
      'This is a course-completion certificate/badge from Cisco Networking Academy. It is not the Cisco CCNA certification exam credential.',
  },
  {
    id: 'ec-council-cehv13-training',
    title: 'CEHv13 Complete Series (Volumes 1–4)',
    issuer: 'EC-Council Academia · Arab Open University - Kuwait',
    status: 'earned',
    statusLabel: 'Course certificate earned',
    credential: 'Certificate of Attendance · issued 27 March 2026',
    summary:
      'Completed the EC-Council Academia CEHv13 Complete Series course through its partnered institution, Arab Open University - Kuwait.',
    detail: [
      'Course completion covers CEHv13 Volumes 1 through 4.',
      'A Certificate of Attendance was issued for the completed course.',
    ],
    honestNote:
      'This verifies CEH training/course completion. It is not the Certified Ethical Hacker exam certification credential.',
    certificateHref: '/certificates/cehv13-course-completion.pdf',
    verificationHref: 'https://aspen.eccouncil.org/VerifyBadge?type=training&a=VwGI+qZW3/VIaYwJjO0WSA==',
    verificationLabel: 'Verify course badge',
  },
  {
    id: 'ccep',
    title: 'Certified Cybersecurity Educator Professional (CCEP)',
    issuer: 'Red Team Leaders',
    status: 'earned',
    statusLabel: 'Certification earned',
    credential: 'Exam passed · issued 11 April 2026',
    summary:
      'Completed all certification requirements and passed the Certified Cybersecurity Educator Professional exam.',
    detail: [
      'The certificate was issued by Red Team Leaders on 11 April 2026.',
      'The supplied verification page confirms the certification credential.',
    ],
    honestNote: 'CCEP certification earned; use the verification link to validate this credential.',
    certificateHref: '/certificates/ccep-certificate.pdf',
    verificationHref: 'https://courses.redteamleaders.com/exam-completion/e229f212ef2fe39b',
    verificationLabel: 'Verify CCEP certification',
  },
  {
    id: 'tryhackme-soc-l1',
    title: 'SOC Level 1 path',
    issuer: 'TryHackMe',
    status: 'in-progress',
    statusLabel: 'In progress',
    credential: 'Path not yet completed',
    summary:
      'Working through TryHackMe SOC Level 1, with blue-team rooms, alert triage, monitoring and practical labs documented on this site.',
    detail: [
      'SOC operations, incident response, log analysis, SIEM, firewall, IDS and vulnerability scanning rooms.',
      'Practical room notes and screenshots are published in the Writeups section.',
      'Traffic, malware analysis and host fundamentals notes are part of the same Fundamentals archive.',
    ],
    honestNote:
      'No path-completion certificate yet. The Writeups archive reflects the rooms I have studied; it is not a claim that the full path is finished.',
  },
];

export const CLAIMS_NOT_MADE = [
  'The CEHv13 course-completion certificate is not the CEH exam certification credential.',
  'I have not passed the Cisco CCNA certification exam; I completed CCNA-track coursework and earned the course certificate/badge.',
  'I do not hold the TryHackMe SOC Level 1 completion certificate yet; the path is in progress.',
  'I have not graduated yet — B.Sc. Cybersecurity at Arab Open University is expected in 2027.',
];
