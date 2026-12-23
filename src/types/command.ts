export type RiskLevel = 'Safe' | 'Caution' | 'Advanced';

export type OperatingSystem =
  | 'All Linux'
  | 'Ubuntu / Debian'
  | 'Linux Mint'
  | 'MATE Desktop'
  | 'Systemd / Modern Linux';

export interface CategoryInfo {
  id: number;
  slug: string;
  name: string;
  description: string;
  popular?: boolean;
  group:
    | 'Core & Files'
    | 'Users & Permissions'
    | 'Hardware & System'
    | 'Networking & Security'
    | 'Packages & Desktop'
    | 'Boot, Kernel & Logs'
    | 'Search, Text & Shell'
    | 'Dev & Automation';
}

export interface CommandEntry {
  id: string;
  title: string;
  command: string;
  category: string;
  categoryName: string;
  description: string;
  risk: RiskLevel;
  operating_system: OperatingSystem;
  tags: string[];
  syntax: string;
  examples: string[];
  explanation: string;
  riskWarning?: string;
  isSudo: boolean;
  beginnerFriendly: boolean;
  popular?: boolean;
  recentlyAdded?: boolean;
}

/**
 * Compact tuple representation for fast startup & minimal memory footprint:
 * [0] title
 * [1] command
 * [2] categoryName (exact match to CategoryInfo.name)
 * [3] description
 * [4] risk: 'Safe' | 'Caution' | 'Advanced'
 * [5] operating_system: OperatingSystem
 * [6] tags: string[]
 * [7] optional extras: { syntax?: string; examples?: string[]; explanation?: string; riskWarning?: string; beginnerFriendly?: boolean; popular?: boolean; recentlyAdded?: boolean }
 */
export type CompactCommand = [
  string,
  string,
  string,
  string,
  RiskLevel,
  OperatingSystem,
  string[],
  {
    syntax?: string;
    examples?: string[];
    explanation?: string;
    riskWarning?: string;
    beginnerFriendly?: boolean;
    popular?: boolean;
    recentlyAdded?: boolean;
  }?,
];

export type AppView =
  | 'overview'
  | 'all'
  | 'categories'
  | 'favorites'
  | 'recent'
  | 'daily'
  | 'settings';

export interface CommandReport {
  id: string;
  commandId: string;
  commandTitle: string;
  commandText: string;
  reason: string;
  details: string;
  createdAt: string;
}
