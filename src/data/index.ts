import type { CategoryInfo, CommandEntry, CompactCommand } from '../types/command';
import { CATEGORIES, CATEGORY_BY_NAME } from './categories';
import { COMMANDS_PART_1 } from './commands/part1';
import { COMMANDS_PART_2 } from './commands/part2';
import { COMMANDS_PART_3 } from './commands/part3';
import { COMMANDS_PART_4 } from './commands/part4';

export { CATEGORIES, CATEGORY_BY_NAME };

const RECENTLY_ADDED_COMMANDS = new Set<string>([
  'btop',
  'rg "useEffect" src/',
  'fd -e tsx App',
  'wpctl status',
  'powerprofilesctl get',
  'croc send backup.zip',
  'docker compose up -d',
  'gh run watch',
  'systemd-analyze security',
  'cat /proc/pressure/cpu /proc/pressure/memory /proc/pressure/io',
  'tar --zstd -cvf archive.tar.zst folder/',
  'resolvectl status',
  'boltctl list',
  'systemd-run --scope -p MemoryMax=512M -p CPUQuota=50% ./heavy_job.sh',
  'eval "$(starship init bash)"',
  'tailscale status',
]);

const DESTRUCTIVE_RE =
  /\b(rm\s+-rf|rm\s+-ri|shred|mkfs\.|wipefs|dd\s+if=|fdisk|cfdisk|parted|userdel\s+-r|ufw\s+reset|reset\s+--hard|truncate\s+-s\s+0|flush\s+dev|crontab\s+-r)\b/i;

function buildDefaultExplanation(entry: CompactCommand): string {
  const [title, command, categoryName, description, risk] = entry;
  const isSudo = /\bsudo\b/.test(command);
  const parts: string[] = [description];
  if (isSudo) {
    parts.push('Runs with elevated administrator privileges via sudo.');
  }
  if (risk === 'Advanced') {
    parts.push(
      `Classified as Advanced in ${categoryName} because incorrect arguments can alter system configuration or data.`
    );
  } else if (risk === 'Caution') {
    parts.push(
      `Classified as Caution because "${title}" modifies state, files, or active services.`
    );
  } else {
    parts.push(`Safe read-only or non-destructive operation in ${categoryName}.`);
  }
  return parts.join(' ');
}

function hydrateCommands(): CommandEntry[] {
  const raw: CompactCommand[] = [
    ...COMMANDS_PART_1,
    ...COMMANDS_PART_2,
    ...COMMANDS_PART_3,
    ...COMMANDS_PART_4,
  ];

  const seenCommands = new Set<string>();
  const hydrated: CommandEntry[] = [];

  for (let idx = 0; idx < raw.length; idx++) {
    const item = raw[idx];
    const [title, command, categoryName, description, risk, operating_system, tags, extras] = item;

    if (seenCommands.has(command)) {
      continue;
    }
    seenCommands.add(command);

    const catInfo = CATEGORY_BY_NAME.get(categoryName);
    const categorySlug = catInfo ? catInfo.slug : categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const isSudo = /\bsudo\b/.test(command);
    const isDestructive = DESTRUCTIVE_RE.test(command);

    const riskWarning =
      extras?.riskWarning ??
      (isDestructive
        ? 'Destructive command: carefully double-check all file paths, device names (/dev/sdX), and flags before running in a terminal.'
        : risk === 'Advanced'
          ? 'Advanced system command: review flags with man or --help before executing on a production machine.'
          : risk === 'Caution' && isSudo
            ? 'Modifies system state with sudo privileges. Verify the target argument before confirming.'
            : undefined);

    hydrated.push({
      id: `cmd-${String(hydrated.length + 1).padStart(4, '0')}`,
      title,
      command,
      category: categorySlug,
      categoryName,
      description,
      risk,
      operating_system,
      tags,
      syntax: extras?.syntax ?? command,
      examples: extras?.examples && extras.examples.length > 0 ? extras.examples : [command],
      explanation: extras?.explanation ?? buildDefaultExplanation(item),
      riskWarning,
      isSudo,
      beginnerFriendly: Boolean(extras?.beginnerFriendly),
      popular: Boolean(extras?.popular),
      recentlyAdded: Boolean(extras?.recentlyAdded) || RECENTLY_ADDED_COMMANDS.has(command),
    });
  }

  return hydrated;
}

export const ALL_COMMANDS: CommandEntry[] = hydrateCommands();

export const COMMAND_BY_ID = new Map<string, CommandEntry>(
  ALL_COMMANDS.map((cmd) => [cmd.id, cmd])
);

export const CATEGORY_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {};
  for (const cat of CATEGORIES) {
    counts[cat.slug] = 0;
  }
  for (const cmd of ALL_COMMANDS) {
    counts[cmd.category] = (counts[cmd.category] || 0) + 1;
  }
  return counts;
})();

export const POPULAR_CATEGORIES: CategoryInfo[] = CATEGORIES.filter((c) => c.popular);

export const POPULAR_COMMANDS: CommandEntry[] = ALL_COMMANDS.filter((c) => c.popular);

export const RECENTLY_ADDED_LIST: CommandEntry[] = ALL_COMMANDS.filter((c) => c.recentlyAdded);

export const BEGINNER_COMMANDS: CommandEntry[] = ALL_COMMANDS.filter(
  (c) => c.beginnerFriendly && c.risk === 'Safe'
);

export function getCommandOfTheDay(date = new Date()): CommandEntry {
  const dayKey = `${date.getUTCFullYear()}-${date.getUTCMonth() + 1}-${date.getUTCDate()}`;
  let hash = 2166136261;
  for (let i = 0; i < dayKey.length; i++) {
    hash ^= dayKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const pool = ALL_COMMANDS.filter((c) => c.risk === 'Safe' || c.popular);
  const index = Math.abs(hash) % pool.length;
  return pool[index] || ALL_COMMANDS[0];
}

export function getRelatedCommands(target: CommandEntry, limit = 4): CommandEntry[] {
  const targetTags = new Set(target.tags);
  const scored: { cmd: CommandEntry; score: number }[] = [];

  for (const cmd of ALL_COMMANDS) {
    if (cmd.id === target.id) continue;
    let score = 0;
    if (cmd.category === target.category) score += 3;
    for (const tag of cmd.tags) {
      if (targetTags.has(tag)) score += 2;
    }
    if (score > 0) {
      scored.push({ cmd, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.cmd);
}
