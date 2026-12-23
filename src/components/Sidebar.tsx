import React from 'react';
import {
  Calendar,
  Compass,
  Download,
  FolderTree,
  History,
  LayoutGrid,
  Moon,
  Settings,
  Sparkles,
  Star,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import type { AppView } from '../types/command';
import { ALL_COMMANDS, CATEGORIES } from '../data';

interface SidebarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  favoritesCount: number;
  recentCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  beginnerMode: boolean;
  onToggleBeginnerMode: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  isInstalled: boolean;
  isInstallable: boolean;
  onInstallClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  favoritesCount,
  recentCount,
  theme,
  onToggleTheme,
  beginnerMode,
  onToggleBeginnerMode,
  mobileOpen,
  onCloseMobile,
  isInstalled,
  isInstallable,
  onInstallClick,
}) => {
  const navItems: {
    id: AppView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'all', label: 'All Commands', icon: LayoutGrid, count: ALL_COMMANDS.length },
    { id: 'categories', label: 'Categories', icon: FolderTree, count: CATEGORIES.length },
    { id: 'favorites', label: 'Favorites', icon: Star, count: favoritesCount },
    { id: 'recent', label: 'Recently Viewed', icon: History, count: recentCount },
    { id: 'daily', label: 'Command of the Day', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNav = (id: AppView) => {
    onSelectView(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)] select-none">
      {/* Top Brand & Nav */}
      <div className="p-4 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => handleNav('overview')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[#090B0F]">
              <Terminal className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
            </div>
            <span className="text-base font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              LINUXHUB
            </span>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-md p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Primary Sidebar Navigation" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`tabular-nums text-xs ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Controls */}
      <div className="border-t border-[var(--border-subtle)] p-4 space-y-2.5">
        <button
          type="button"
          onClick={onToggleBeginnerMode}
          aria-pressed={beginnerMode}
          className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors duration-150 ${
            beginnerMode
              ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <span className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Beginner Mode</span>
          </span>
          <span className="font-mono text-[11px]">{beginnerMode ? 'ON' : 'OFF'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                <span>Light Theme</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                <span>Dark Theme</span>
              </>
            )}
          </button>
        </div>

        {!isInstalled && (
          <button
            type="button"
            onClick={onInstallClick}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>{isInstallable ? 'Install LINUXHUB' : 'Install App'}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50"
          onClick={onCloseMobile}
        >
          <aside
            className="h-full w-72 max-w-[85vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
