import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  FolderTree,
  LayoutGrid,
  Menu,
  Shuffle,
  Star,
  Terminal,
} from 'lucide-react';
import type {
  AppView,
  CommandEntry,
  CommandReport,
  OperatingSystem,
  RiskLevel,
} from './types/command';
import {
  ALL_COMMANDS,
  CATEGORIES,
  COMMAND_BY_ID,
  getCommandOfTheDay,
} from './data';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAppServiceWorker, useOnlineStatus, usePWAInstall } from './hooks/usePWA';
import { CategoriesView } from './components/CategoriesView';
import { DailyView, FavoritesView, RecentView } from './components/CollectionView';
import { CommandDetailsDrawer } from './components/CommandDetailsDrawer';
import { CommandsCatalogView } from './components/CommandsCatalogView';
import { OverviewView } from './components/OverviewView';
import { InstallGuideModal, OfflineIndicator, UpdateToast } from './components/PWABanners';
import { SearchBar } from './components/SearchBar';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('linuxhub_theme', 'dark');
  const [beginnerMode, setBeginnerMode] = useLocalStorage<boolean>('linuxhub_beginner_mode', false);
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('linuxhub_favorites', []);
  const [recentIds, setRecentIds] = useLocalStorage<string[]>('linuxhub_recent', []);
  const [searchHistory, setSearchHistory] = useLocalStorage<string[]>('linuxhub_search_history', []);
  const [reports, setReports] = useLocalStorage<CommandReport[]>('linuxhub_reports', []);
  const [installDismissed, setInstallDismissed] = useLocalStorage<boolean>('linuxhub_install_dismissed', false);

  const [activeView, setActiveView] = useState<AppView>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<RiskLevel | 'All'>('All');
  const [selectedOS, setSelectedOS] = useState<OperatingSystem | 'All'>('All');
  const [activeCommand, setActiveCommand] = useState<CommandEntry | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const topSearchRef = useRef<HTMLInputElement | null>(null);
  const heroSearchRef = useRef<HTMLInputElement | null>(null);

  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const {
    needRefresh,
    dismissRefresh,
    checkingUpdate,
    checkForUpdates,
    applyUpdate,
    hasServiceWorker,
  } = useAppServiceWorker();

  // Sync theme class & meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#090B0F' : '#FFFFFF');
    }
  }, [theme]);

  // Deep-link ?cmd= support on initial load
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cmdId = params.get('cmd');
      if (cmdId) {
        const found = COMMAND_BY_ID.get(cmdId);
        if (found) {
          setActiveCommand(found);
        }
      }
    } catch {
      // Ignore invalid URL params
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2200);
  }, []);

  const favoritesSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const favoriteCommands = useMemo(
    () =>
      favoriteIds
        .map((id) => COMMAND_BY_ID.get(id))
        .filter((c): c is CommandEntry => Boolean(c)),
    [favoriteIds]
  );

  const recentCommands = useMemo(
    () =>
      recentIds
        .map((id) => COMMAND_BY_ID.get(id))
        .filter((c): c is CommandEntry => Boolean(c)),
    [recentIds]
  );

  const dailyCommand = useMemo(() => getCommandOfTheDay(), []);

  const recordRecent = useCallback(
    (id: string) => {
      setRecentIds((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 30));
    },
    [setRecentIds]
  );

  const handleToggleFavorite = useCallback(
    (id: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          showToast('Removed from favorites');
          return prev.filter((item) => item !== id);
        }
        showToast('Saved to favorites');
        return [id, ...prev];
      });
    },
    [setFavoriteIds, showToast]
  );

  const handleSelectCommand = useCallback(
    (cmd: CommandEntry) => {
      setActiveCommand(cmd);
      recordRecent(cmd.id);
    },
    [recordRecent]
  );

  const handleCopyCommand = useCallback(
    async (cmd: CommandEntry, customText?: string) => {
      const text = customText ?? cmd.command;
      try {
        await navigator.clipboard.writeText(text);
        recordRecent(cmd.id);
        showToast(`Copied: ${text.length > 42 ? text.slice(0, 42) + '...' : text}`);
      } catch {
        showToast('Clipboard blocked — select and copy manually');
      }
    },
    [recordRecent, showToast]
  );

  const handleCopyCollection = useCallback(
    async (commands: CommandEntry[], label: string) => {
      const script = [
        `# LINUXHUB Collection: ${label}`,
        ...commands.map((c) => `# ${c.title}\n${c.command}`),
      ].join('\n\n');
      try {
        await navigator.clipboard.writeText(script);
        showToast(`Copied ${commands.length} commands from ${label}`);
      } catch {
        showToast('Clipboard access unavailable');
      }
    },
    [showToast]
  );

  const handleRecordSearchHistory = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;
      setSearchHistory((prev) => [trimmed, ...prev.filter((q) => q !== trimmed)].slice(0, 12));
      if (activeView !== 'all') {
        setActiveView('all');
      }
    },
    [activeView, setSearchHistory]
  );

  const handleSearchChange = useCallback(
    (val: string) => {
      setSearchQuery(val);
      if (val.trim().length >= 2 && activeView === 'overview') {
        // Keep seamless typing in overview hero, or switch to all on Enter / top search
      } else if (val.trim().length > 0 && activeView !== 'overview' && activeView !== 'all') {
        setActiveView('all');
      }
    },
    [activeView]
  );

  const handleSelectCategory = useCallback((slug: string) => {
    setSelectedCategory(slug);
    setActiveView('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRandomCommand = useCallback(() => {
    const pool = beginnerMode
      ? ALL_COMMANDS.filter((c) => c.risk === 'Safe')
      : ALL_COMMANDS;
    const picked = pool[Math.floor(Math.random() * pool.length)] || ALL_COMMANDS[0];
    handleSelectCommand(picked);
  }, [beginnerMode, handleSelectCommand]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedRisk('All');
    setSelectedOS('All');
  }, []);

  const handleInstallAction = useCallback(async () => {
    if (isInstallable) {
      await install();
    } else {
      setInstallGuideOpen(true);
    }
  }, [install, isInstallable]);

  const handleSubmitReport = useCallback(
    (reportData: Omit<CommandReport, 'id' | 'createdAt'>) => {
      const entry: CommandReport = {
        ...reportData,
        id: `rep-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setReports((prev) => [entry, ...prev]);
      showToast('Report saved locally');
    },
    [setReports, showToast]
  );

  // Global Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const input = activeView === 'overview' && heroSearchRef.current
          ? heroSearchRef.current
          : topSearchRef.current;
        input?.focus();
        input?.select();
        return;
      }

      if (isInput) return;

      if (e.key === '/') {
        e.preventDefault();
        const input = activeView === 'overview' && heroSearchRef.current
          ? heroSearchRef.current
          : topSearchRef.current;
        input?.focus();
      } else if (e.key.toLowerCase() === 'r' && !activeCommand) {
        e.preventDefault();
        handleRandomCommand();
      } else if (e.key.toLowerCase() === 't' && !activeCommand) {
        e.preventDefault();
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCommand, activeView, handleRandomCommand, setTheme]);

  // Breadcrumb label
  const breadcrumbLabel = useMemo(() => {
    if (activeView === 'overview') return 'Overview';
    if (activeView === 'all') {
      if (selectedCategory !== 'all') {
        const cat = CATEGORIES.find((c) => c.slug === selectedCategory);
        return cat ? `All Commands / ${cat.name}` : 'All Commands';
      }
      return 'All Commands';
    }
    if (activeView === 'categories') return 'Categories';
    if (activeView === 'favorites') return 'Favorites';
    if (activeView === 'recent') return 'Recently Viewed';
    if (activeView === 'daily') return 'Command of the Day';
    return 'Settings';
  }, [activeView, selectedCategory]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0 });
        }}
        favoritesCount={favoriteCommands.length}
        recentCount={recentCommands.length}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        beginnerMode={beginnerMode}
        onToggleBeginnerMode={() => setBeginnerMode((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        isInstalled={isInstalled}
        isInstallable={isInstallable}
        onInstallClick={handleInstallAction}
      />

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col lg:pl-64 pb-16 lg:pb-0">
        <OfflineIndicator isOnline={isOnline} />

        {/* Compact Top Bar (Three-Zone Contract) */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 px-4 py-3 backdrop-blur-xs sm:px-6">
          {/* Left Zone: Mobile Menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation sidebar"
              className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <Terminal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                LINUXHUB
              </span>
            </div>
            <span className="hidden lg:inline-block truncate max-w-[240px] text-xs font-medium text-[var(--text-secondary)]">
              {breadcrumbLabel}
            </span>
          </div>

          {/* Center Zone: Global Instant Search */}
          <div className="hidden sm:block w-full max-w-md">
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                if (val.trim() && activeView !== 'all') {
                  setActiveView('all');
                }
              }}
              onSubmitSearch={handleRecordSearchHistory}
              onSelectCommand={handleSelectCommand}
              onSelectCategory={handleSelectCategory}
              searchHistory={searchHistory}
              onClearHistory={() => setSearchHistory([])}
              placeholder="Search commands (Ctrl+K)..."
              inputRef={topSearchRef}
            />
          </div>

          {/* Right Zone: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleRandomCommand}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Random</span>
            </button>
          </div>
        </header>

        {/* Mobile Compact Search Strip */}
        {activeView !== 'overview' && (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 sm:hidden">
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                if (val.trim() && activeView !== 'all') {
                  setActiveView('all');
                }
              }}
              onSubmitSearch={handleRecordSearchHistory}
              onSelectCommand={handleSelectCommand}
              onSelectCategory={handleSelectCategory}
              searchHistory={searchHistory}
              onClearHistory={() => setSearchHistory([])}
              placeholder="Search Linux commands..."
            />
          </div>
        )}

        {/* Active Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeView === 'overview' && (
            <OverviewView
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              onSearchSubmit={handleRecordSearchHistory}
              searchHistory={searchHistory}
              onClearHistory={() => setSearchHistory([])}
              dailyCommand={dailyCommand}
              favorites={favoritesSet}
              beginnerMode={beginnerMode}
              onToggleFavorite={handleToggleFavorite}
              onSelectCommand={handleSelectCommand}
              onSelectCategory={handleSelectCategory}
              onBrowseAll={() => setActiveView('all')}
              onBrowseCategories={() => setActiveView('categories')}
              onRandomCommand={handleRandomCommand}
              onCopy={handleCopyCommand}
              isInstalled={isInstalled}
              isInstallable={isInstallable}
              isIOS={isIOS}
              installDismissed={installDismissed}
              onInstallApp={handleInstallAction}
              onOpenInstallGuide={() => setInstallGuideOpen(true)}
              onDismissInstall={() => setInstallDismissed(true)}
              heroSearchRef={heroSearchRef}
            />
          )}

          {activeView === 'all' && (
            <CommandsCatalogView
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedRisk={selectedRisk}
              selectedOS={selectedOS}
              beginnerMode={beginnerMode}
              favorites={favoritesSet}
              onCategoryChange={setSelectedCategory}
              onRiskChange={setSelectedRisk}
              onOSChange={setSelectedOS}
              onResetFilters={handleResetFilters}
              onToggleFavorite={handleToggleFavorite}
              onSelectCommand={handleSelectCommand}
              onCopy={handleCopyCommand}
              onCopyCollection={handleCopyCollection}
            />
          )}

          {activeView === 'categories' && (
            <CategoriesView onSelectCategory={handleSelectCategory} />
          )}

          {activeView === 'favorites' && (
            <FavoritesView
              commands={favoriteCommands}
              favorites={favoritesSet}
              beginnerMode={beginnerMode}
              onToggleFavorite={handleToggleFavorite}
              onSelectCommand={handleSelectCommand}
              onCopy={handleCopyCommand}
              onCopyCollection={handleCopyCollection}
              onBrowseAll={() => setActiveView('all')}
            />
          )}

          {activeView === 'recent' && (
            <RecentView
              commands={recentCommands}
              favorites={favoritesSet}
              beginnerMode={beginnerMode}
              onToggleFavorite={handleToggleFavorite}
              onSelectCommand={handleSelectCommand}
              onCopy={handleCopyCommand}
              onClearRecent={() => setRecentIds([])}
              onBrowseAll={() => setActiveView('all')}
            />
          )}

          {activeView === 'daily' && (
            <DailyView
              dailyCommand={dailyCommand}
              isFavorite={favoritesSet.has(dailyCommand.id)}
              onToggleFavorite={handleToggleFavorite}
              onCopy={handleCopyCommand}
              onRandomCommand={handleRandomCommand}
              onSelectCommand={handleSelectCommand}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              theme={theme}
              onSetTheme={setTheme}
              beginnerMode={beginnerMode}
              onToggleBeginnerMode={() => setBeginnerMode((prev) => !prev)}
              favoritesCount={favoriteCommands.length}
              recentCount={recentCommands.length}
              searchHistoryCount={searchHistory.length}
              reports={reports}
              onClearFavorites={() => setFavoriteIds([])}
              onClearRecent={() => setRecentIds([])}
              onClearHistory={() => setSearchHistory([])}
              onClearReports={() => setReports([])}
              isOnline={isOnline}
              isInstalled={isInstalled}
              isInstallable={isInstallable}
              onInstallApp={handleInstallAction}
              onOpenInstallGuide={() => setInstallGuideOpen(true)}
              hasServiceWorker={hasServiceWorker}
              needRefresh={needRefresh}
              checkingUpdate={checkingUpdate}
              onCheckUpdate={checkForUpdates}
              onApplyUpdate={applyUpdate}
            />
          )}
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-[var(--border-subtle)] px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <p>
              Developed by Ameen —{' '}
              <a
                href="https://iamameen.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--text-primary)] hover:text-[var(--accent)] hover:underline"
              >
                https://iamameen.vercel.app/
              </a>
            </p>
            <p className="tabular-nums text-[var(--text-muted)]">
              {ALL_COMMANDS.length.toLocaleString()} Linux commands · {CATEGORIES.length} categories
            </p>
          </div>
        </footer>
      </div>

      {/* Compact Mobile Bottom Navigation (keeps total sticky height <= 15%) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)] px-2 lg:hidden"
      >
        {(
          [
            { id: 'overview', label: 'Home', icon: Compass },
            { id: 'all', label: 'Commands', icon: LayoutGrid },
            { id: 'categories', label: 'Topics', icon: FolderTree },
            { id: 'favorites', label: 'Saved', icon: Star },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium transition-colors ${
                active ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Command Details Slide-Over Drawer */}
      <CommandDetailsDrawer
        command={activeCommand}
        isFavorite={activeCommand ? favoritesSet.has(activeCommand.id) : false}
        onClose={() => setActiveCommand(null)}
        onToggleFavorite={handleToggleFavorite}
        onSelectCommand={handleSelectCommand}
        onCopy={handleCopyCommand}
        onSubmitReport={handleSubmitReport}
      />

      {/* PWA Install Instructions Modal */}
      <InstallGuideModal
        open={installGuideOpen}
        isIOS={isIOS}
        onClose={() => setInstallGuideOpen(false)}
      />

      {/* Service Worker Update Available Toast */}
      <UpdateToast
        needRefresh={needRefresh}
        onUpdate={applyUpdate}
        onDismiss={dismissRefresh}
      />

      {/* Transient Copy / Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] shadow-lg lg:bottom-5 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
