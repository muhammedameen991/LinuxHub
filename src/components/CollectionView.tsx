import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Download,
  History,
  Shuffle,
  Star,
  Terminal,
} from 'lucide-react';
import type { CommandEntry } from '../types/command';
import { CommandCard, RiskIndicator } from './CommandCard';

interface FavoritesViewProps {
  commands: CommandEntry[];
  favorites: Set<string>;
  beginnerMode: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onCopy: (cmd: CommandEntry) => void;
  onCopyCollection: (commands: CommandEntry[], label: string) => void;
  onBrowseAll: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  commands,
  favorites,
  beginnerMode,
  onToggleFavorite,
  onSelectCommand,
  onCopy,
  onCopyCollection,
  onBrowseAll,
}) => {
  const [copiedAll, setCopiedAll] = useState(false);

  const handleExportTxt = () => {
    const lines = [
      '# LINUXHUB — Exported Favorite Commands',
      `# Exported: ${new Date().toISOString()}`,
      `# Total Commands: ${commands.length}`,
      '',
      ...commands.flatMap((cmd) => [
        `## ${cmd.title} [${cmd.categoryName} | ${cmd.risk}]`,
        `# ${cmd.description}`,
        cmd.command,
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linuxhub-favorites-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyAll = () => {
    onCopyCollection(commands, 'Favorites');
    setCopiedAll(true);
    window.setTimeout(() => setCopiedAll(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Favorites</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            <span className="tabular-nums">{commands.length}</span> bookmarked{' '}
            {commands.length === 1 ? 'command' : 'commands'} saved locally offline.
          </p>
        </div>

        {commands.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
            >
              {copiedAll ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied All</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Collection</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleExportTxt}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export TXT</span>
            </button>
          </div>
        )}
      </div>

      {commands.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-16 text-center space-y-3">
          <Star className="h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              No favorite commands yet
            </h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-sm">
              Click the star icon on any command card to build your personal Linux cheat sheet and export it anytime as TXT.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseAll}
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Browse Commands
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {commands.map((cmd) => (
            <CommandCard
              key={cmd.id}
              command={cmd}
              isFavorite={favorites.has(cmd.id)}
              beginnerMode={beginnerMode}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectCommand}
              onCopy={onCopy}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface RecentViewProps {
  commands: CommandEntry[];
  favorites: Set<string>;
  beginnerMode: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onCopy: (cmd: CommandEntry) => void;
  onClearRecent: () => void;
  onBrowseAll: () => void;
}

export const RecentView: React.FC<RecentViewProps> = ({
  commands,
  favorites,
  beginnerMode,
  onToggleFavorite,
  onSelectCommand,
  onCopy,
  onClearRecent,
  onBrowseAll,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Recently Viewed</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Commands you recently inspected or copied.
          </p>
        </div>
        {commands.length > 0 && (
          <button
            type="button"
            onClick={onClearRecent}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors self-start sm:self-auto"
          >
            Clear History
          </button>
        )}
      </div>

      {commands.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-16 text-center space-y-3">
          <History className="h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              No recently viewed commands
            </h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-sm">
              Open or copy any command from the library and it will appear here for quick access.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseAll}
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Explore Library
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {commands.map((cmd) => (
            <CommandCard
              key={cmd.id}
              command={cmd}
              isFavorite={favorites.has(cmd.id)}
              beginnerMode={beginnerMode}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectCommand}
              onCopy={onCopy}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface DailyViewProps {
  dailyCommand: CommandEntry;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopy: (cmd: CommandEntry) => void;
  onRandomCommand: () => void;
  onSelectCommand: (cmd: CommandEntry) => void;
}

export const DailyView: React.FC<DailyViewProps> = ({
  dailyCommand,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onRandomCommand,
  onSelectCommand,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(dailyCommand);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[var(--accent)]" />
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">
              Command of the Day
            </h1>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Learn one practical Linux command every day, calculated offline.
          </p>
        </div>

        <button
          type="button"
          onClick={onRandomCommand}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors self-start sm:self-auto"
        >
          <Shuffle className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>Random Discovery</span>
        </button>
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{dailyCommand.categoryName}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <span>{dailyCommand.operating_system}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <RiskIndicator risk={dailyCommand.risk} />
            </div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              {dailyCommand.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(dailyCommand.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            <Star
              className={`h-4 w-4 ${isFavorite ? 'fill-[var(--warning)] text-[var(--warning)]' : ''}`}
            />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-terminal)] p-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <code className="overflow-x-auto whitespace-nowrap font-mono text-sm text-[var(--text-primary)]">
              {dailyCommand.command}
            </code>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Command</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p className="text-[var(--text-primary)]">{dailyCommand.description}</p>
          <p>{dailyCommand.explanation}</p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <span className="text-xs text-[var(--text-muted)]">
            {dailyCommand.tags.join(' · ')}
          </span>
          <button
            type="button"
            onClick={() => onSelectCommand(dailyCommand)}
            className="text-xs font-medium text-[var(--accent)] hover:underline"
          >
            Open Full Details
          </button>
        </div>
      </div>
    </div>
  );
};
