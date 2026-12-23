import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  Shuffle,
  Terminal,
} from 'lucide-react';
import type { CategoryInfo, CommandEntry } from '../types/command';
import {
  ALL_COMMANDS,
  BEGINNER_COMMANDS,
  CATEGORIES,
  CATEGORY_COUNTS,
  POPULAR_CATEGORIES,
  POPULAR_COMMANDS,
  RECENTLY_ADDED_LIST,
} from '../data';
import { CommandCard, RiskIndicator } from './CommandCard';
import { InstallPromptCard } from './PWABanners';
import { SearchBar } from './SearchBar';

interface OverviewViewProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  searchHistory: string[];
  onClearHistory: () => void;
  dailyCommand: CommandEntry;
  favorites: Set<string>;
  beginnerMode: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onSelectCategory: (slug: string) => void;
  onBrowseAll: () => void;
  onBrowseCategories: () => void;
  onRandomCommand: () => void;
  onCopy: (cmd: CommandEntry) => void;
  isInstalled: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  installDismissed: boolean;
  onInstallApp: () => void;
  onOpenInstallGuide: () => void;
  onDismissInstall: () => void;
  heroSearchRef: React.RefObject<HTMLInputElement | null>;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  searchHistory,
  onClearHistory,
  dailyCommand,
  favorites,
  beginnerMode,
  onToggleFavorite,
  onSelectCommand,
  onSelectCategory,
  onBrowseAll,
  onBrowseCategories,
  onRandomCommand,
  onCopy,
  isInstalled,
  isInstallable,
  isIOS,
  installDismissed,
  onInstallApp,
  onOpenInstallGuide,
  onDismissInstall,
  heroSearchRef,
}) => {
  const [curatedTab, setCuratedTab] = useState<'popular' | 'recent' | 'beginner'>(
    beginnerMode ? 'beginner' : 'popular'
  );
  const [dailyCopied, setDailyCopied] = useState(false);

  const curatedList =
    curatedTab === 'popular'
      ? POPULAR_COMMANDS.slice(0, 9)
      : curatedTab === 'recent'
        ? RECENTLY_ADDED_LIST.slice(0, 9)
        : BEGINNER_COMMANDS.slice(0, 9);

  const handleCopyDaily = () => {
    onCopy(dailyCommand);
    setDailyCopied(true);
    window.setTimeout(() => setDailyCopied(false), 1600);
  };

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-8 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-2xl text-center space-y-5">
          <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-terminal)]">
            <Terminal className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              Master Your Linux Terminal.
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Every Linux Command. One Place. Discover, learn, and copy verified commands offline.
            </p>
          </div>

          <div className="pt-1">
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onSubmitSearch={onSearchSubmit}
              onSelectCommand={onSelectCommand}
              onSelectCategory={onSelectCategory}
              searchHistory={searchHistory}
              onClearHistory={onClearHistory}
              large
              inputRef={heroSearchRef}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)] pt-1">
            <span className="tabular-nums font-medium text-[var(--text-primary)]">
              {ALL_COMMANDS.length.toLocaleString()} verified commands
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
            <span className="tabular-nums">{CATEGORIES.length} categories</span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
            <button
              type="button"
              onClick={onRandomCommand}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discover Random Command</span>
            </button>
          </div>
        </div>
      </section>

      {/* PWA Install Prompt Card */}
      <InstallPromptCard
        isInstalled={isInstalled}
        isInstallable={isInstallable}
        isIOS={isIOS}
        dismissed={installDismissed}
        onInstall={onInstallApp}
        onOpenGuide={onOpenInstallGuide}
        onDismiss={onDismissInstall}
      />

      {/* Command of the Day Spotlight */}
      <section aria-labelledby="cotd-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <h2 id="cotd-heading" className="text-base font-semibold text-[var(--text-primary)]">
              Command of the Day
            </h2>
          </div>
          <button
            type="button"
            onClick={onRandomCommand}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Try Random</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{dailyCommand.categoryName}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <RiskIndicator risk={dailyCommand.risk} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              {dailyCommand.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">{dailyCommand.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-terminal)] px-3 py-2">
              <code className="font-mono text-xs sm:text-sm text-[var(--text-primary)] whitespace-nowrap">
                {dailyCommand.command}
              </code>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyDaily}
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                {dailyCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onSelectCommand(dailyCommand)}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
              >
                <span>Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section aria-labelledby="popular-cats-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="popular-cats-heading" className="text-base font-semibold text-[var(--text-primary)]">
            Popular Categories
          </h2>
          <button
            type="button"
            onClick={onBrowseCategories}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            <span>View all {CATEGORIES.length} categories</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {POPULAR_CATEGORIES.slice(0, 9).map((cat: CategoryInfo) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className="flex flex-col justify-between gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-left hover:border-[var(--border-strong)] transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {cat.name}
                </span>
                <span className="tabular-nums text-xs text-[var(--text-muted)] shrink-0">
                  {CATEGORY_COUNTS[cat.slug] ?? 0}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                {cat.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Command Collections (Popular / Recently Added / Beginner Friendly) */}
      <section aria-labelledby="curated-commands-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Command highlights"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={curatedTab === 'popular'}
              onClick={() => setCuratedTab('popular')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                curatedTab === 'popular'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Popular Commands
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={curatedTab === 'recent'}
              onClick={() => setCuratedTab('recent')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                curatedTab === 'recent'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Recently Added
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={curatedTab === 'beginner'}
              onClick={() => setCuratedTab('beginner')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                curatedTab === 'beginner'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Beginner Friendly
            </button>
          </div>

          <button
            type="button"
            onClick={onBrowseAll}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap self-start sm:self-auto"
          >
            <span>Browse all {ALL_COMMANDS.length.toLocaleString()} commands</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <h2 id="curated-commands-heading" className="sr-only">
          Featured Commands
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {curatedList.map((cmd) => (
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
      </section>

      {/* Beginner Guide */}
      <section
        aria-labelledby="beginner-guide-heading"
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <h2 id="beginner-guide-heading" className="text-base font-semibold text-[var(--text-primary)]">
            Beginner Terminal Guide
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              1. Check Risk Labels First
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong>Safe</strong> commands only inspect or read info. <strong>Caution</strong> and{' '}
              <strong>Advanced</strong> commands alter files, services, or disks—always read the target path first.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              2. Understand <code className="font-mono">sudo</code>
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Commands starting with <code className="font-mono">sudo</code> run as administrator. Only use{' '}
              <code className="font-mono">sudo</code> when modifying system packages, hardware, or root-owned files.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              3. Read Built-In Manuals
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Run <code className="font-mono">man &lt;command&gt;</code> or{' '}
              <code className="font-mono">&lt;command&gt; --help</code> anytime—even offline—to verify flags on your distro.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              4. Combine Tools with Pipes
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Use <code className="font-mono">|</code> to send output of one command into another, like{' '}
              <code className="font-mono">dmesg | grep usb</code> to filter logs quickly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
