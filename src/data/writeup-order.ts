/**
 * Order of the TryHackMe Fundamentals rooms as they appear across the
 * Cyber Security 101 path, with the Pre Security cloud room first.
 * Only rooms present in this archive are listed; unrecorded rooms are omitted.
 */
export const WRITEUP_PATH_ORDER = [
  'cloud-computing-fundamentals', // Pre Security: Computer Fundamentals
  'linux-fundamentals', // Cyber Security 101: Linux Fundamentals
  'windows-fundamentals-1', // Windows and AD Fundamentals
  'windows-fundamentals-2',
  'active-directory-basics',
  'windows-command-line', // Command Line
  'windows-powershell',
  'networking-essentials', // Networking
  'wireshark-basics',
  'javascript-essentials', // Web Hacking
  'sql-fundamentals',
  'soc-fundamentals', // Defensive Security
  'digital-forensics-fundamentals',
  'incident-response-fundamentals',
  'log-fundamentals',
  'introduction-to-siem', // Security Solutions
  'firewall-fundamentals',
  'ids-fundamentals',
  'vulnerability-scanner-overview',
  'capa-fundamentals', // Defensive Security Tooling
  'remnux',
  'flarevm',
] as const;

const pathOrder = new Map<string, number>(WRITEUP_PATH_ORDER.map((id, index) => [id, index]));

export function sortWriteupsByPath<T extends { id: string }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const orderDifference = (pathOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (pathOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER);
    return orderDifference || a.id.localeCompare(b.id);
  });
}
