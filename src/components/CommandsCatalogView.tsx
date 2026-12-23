import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, SearchX } from 'lucide-react';
import type { CommandEntry, OperatingSystem, RiskLevel } from '../types/command';
import { ALL_COMMANDS, CATEGORIES } from '../data';
import { CommandCard } from './CommandCard';

interface CommandsCatalogViewProps {
  searchQuery: string;
  selectedCategory: string;
  selectedRisk: RiskLevel | 'All';
  selectedOS: OperatingSystem | 'All';
  beginnerMode: boolean;
  favorites: Set<string>;
  onCategoryChange: (slug: string) => void;
  onRiskChange: (risk: RiskLevel | 'All') => void;
  onOSChange: (os: OperatingSystem | 'All') => void;
  onResetFilters: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onCopy: (cmd: CommandEntry) => void;
  onCopyCollection: (commands: CommandEntry[], label: string) => void;
}

const PAGE_SIZE = 48;

export const CommandsCatalogView: React.FC<CommandsCatalogViewProps> = ({
  searchQuery,
  selectedCategory,
  selectedRisk,
  selectedOS,
  beginnerMode,
  favorites,
  onCategoryChange,
  onRiskChange,
  onOSChange,
  onResetFilters,
  onToggleFavorite,
  onSelectCommand,
  onCopy,
  onCopyCollection,
}) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedCollection, setCopiedCollection] = useState(false);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedRisk, selectedOS, beginnerMode]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALL_COMMANDS.filter((cmd) => {
      if (selectedCategory !== 'all' && cmd.category !== selectedCategory) return false;
      if (selectedRisk !== 'All' && cmd.risk !== selectedRisk) return false;
      if (selectedOS !== 'All' && cmd.operating_system !== selectedOS) return false;
      if (q) {
        const match =
          cmd.title.toLowerCase().includes(q) ||
          cmd.command.toLowerCase().includes(q) ||
          cmd.description.toLowerCase().includes(q) ||
          cmd.categoryName.toLowerCase().includes(q) ||
          cmd.tags.some((t) => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });

    if (beginnerMode) {
      return [...list].sort((a, b) => {
        const aScore = (a.beginnerFriendly ? 2 : 0) + (a.risk === 'Safe' ? 1 : 0);
        const bScore = (b.beginnerFriendly ? 2 : 0) + (b.risk === 'Safe' ? 1 : 0);
        return bScore - aScore;
      });
    }
    return list;
  }, [searchQuery, selectedCategory, selectedRisk, selectedOS, beginnerMode]);

  const visibleCommands = filtered.slice(0, visibleCount);
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedRisk !== 'All' ||
    selectedOS !== 'All';

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'All Categories'
      : CATEGORIES.find((c) => c.slug === selectedCategory)?.name ?? 'Commands';

  const handleCopyAllVisible = () => {
    const target = filtered.slice(0, 50);
    onCopyCollection(target, activeCategoryName);
    setCopiedCollection(true);
    window.setTimeout(() => setCopiedCollection(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* View Header & Filter Bar */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">
              {activeCategoryName}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Showing{' '}
              <span className="tabular-nums font-medium text-[var(--text-primary)]">
                {filtered.length.toLocaleString()}
              </span>{' '}
              {filtered.length === 1 ? 'command' : 'commands'}
              {beginnerMode ? ' · Prioritized for beginners' : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filtered.length > 0 && (
              <button
                type="button"
                onClick={handleCopyAllVisible}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
              >
                {copiedCollection ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">
                      Copied {Math.min(filtered.length, 50)} commands
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>
                      Copy Collection ({Math.min(filtered.length, 50)})
                    </span>
                  </>
                )}
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Risk Segmented Control */}
          <div
            role="group"
            aria-label="Filter by risk level"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-1"
          >
            {(['All', 'Safe', 'Caution', 'Advanced'] as const).map((risk) => (
              <button
                key={risk}
                type="button"
                onClick={() => onRiskChange(risk)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedRisk === risk
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {risk}
              </button>
            ))}
          </div>

          {/* Category Select */}
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--text-primary)] max-w-full sm:max-w-[240px]"
          >
            <option value="all">All 60 Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.id}. {cat.name}
              </option>
            ))}
          </select>

          {/* Distro / OS Select */}
          <select
            value={selectedOS}
            onChange={(e) => onOSChange(e.target.value as OperatingSystem | 'All')}
            aria-label="Filter by Linux distribution"
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
          >
            <option value="All">All Distributions</option>
            <option value="All Linux">Universal Linux</option>
            <option value="Ubuntu / Debian">Ubuntu / Debian</option>
            <option value="Linux Mint">Linux Mint</option>
            <option value="MATE Desktop">MATE Desktop</option>
            <option value="Systemd / Modern Linux">Systemd / Modern Linux</option>
          </select>
        </div>
      </div>

      {/* Results or Empty State */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-16 text-center space-y-3">
          <SearchX className="h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              No matching commands found
            </h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-md">
              Try a shorter keyword like <code className="font-mono">ip</code>,{' '}
              <code className="font-mono">apt</code>, <code className="font-mono">tar</code>, or reset active category and risk filters.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {visibleCommands.map((cmd) => (
              <CommandCard
                key={cmd.id}
                command={cmd}
                isFavorite={favorites.has(cmd.id)}
                searchQuery={searchQuery}
                beginnerMode={beginnerMode}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectCommand}
                onCopy={onCopy}
              />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="flex flex-col items-center gap-2 pt-4">
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                Showing {visibleCommands.length.toLocaleString()} of {filtered.length.toLocaleString()}
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                Load {Math.min(PAGE_SIZE, filtered.length - visibleCount)} More Commands
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
