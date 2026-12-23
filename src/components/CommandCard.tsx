import React, { useState } from 'react';
import { AlertTriangle, Check, Copy, ShieldAlert, ShieldCheck, Star } from 'lucide-react';
import type { CommandEntry, RiskLevel } from '../types/command';

interface CommandCardProps {
  command: CommandEntry;
  isFavorite: boolean;
  searchQuery?: string;
  beginnerMode?: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (command: CommandEntry) => void;
  onCopy: (command: CommandEntry) => void;
}

export function highlightMatch(text: string, query?: string): React.ReactNode {
  const q = query?.trim();
  if (!q || q.length < 2) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;

  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        className="rounded-xs bg-[var(--accent-soft)] px-0.5 text-[var(--accent)] font-medium"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function RiskIndicator({ risk }: { risk: RiskLevel }) {
  if (risk === 'Safe') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Safe</span>
      </span>
    );
  }
  if (risk === 'Caution') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--warning)]">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Caution</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--danger)]">
      <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Advanced</span>
    </span>
  );
}

export const CommandCard: React.FC<CommandCardProps> = React.memo(
  ({ command, isFavorite, searchQuery, beginnerMode, onToggleFavorite, onSelect, onCopy }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
      e.stopPropagation();
      onCopy(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };

    const handleFavorite = (e: React.MouseEvent) => {
      e.stopPropagation();
      onToggleFavorite(command.id);
    };

    return (
      <article
        onClick={() => onSelect(command)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(command);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${command.title}`}
        className="group flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-left transition-colors duration-150 hover:border-[var(--border-strong)] cursor-pointer"
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15px] font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
              {highlightMatch(command.title, searchQuery)}
            </h3>
            <button
              type="button"
              onClick={handleFavorite}
              aria-label={isFavorite ? `Remove ${command.title} from favorites` : `Save ${command.title} to favorites`}
              title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              className={`shrink-0 rounded-md p-1.5 transition-colors duration-150 ${
                isFavorite
                  ? 'text-[var(--warning)] hover:bg-[var(--bg-surface-muted)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Star className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
            {highlightMatch(command.description, searchQuery)}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-terminal)] px-3 py-2">
            <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] text-[var(--text-primary)]">
              {highlightMatch(command.command, searchQuery)}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy command: ${command.command}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="truncate">{command.categoryName}</span>
              {command.isSudo && (
                <>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                  <span className="font-mono text-[11px] text-[var(--warning)]">sudo</span>
                </>
              )}
              {beginnerMode && command.beginnerFriendly && (
                <>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--accent)]">Beginner tip</span>
                </>
              )}
            </div>
            <RiskIndicator risk={command.risk} />
          </div>
        </div>
      </article>
    );
  }
);

CommandCard.displayName = 'CommandCard';
