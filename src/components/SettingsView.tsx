import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Keyboard,
  Moon,
  RefreshCw,
  Shield,
  Sparkles,
  Sun,
  Trash2,
} from 'lucide-react';
import type { CommandReport } from '../types/command';
import { ALL_COMMANDS } from '../data';

interface SettingsViewProps {
  theme: 'dark' | 'light';
  onSetTheme: (theme: 'dark' | 'light') => void;
  beginnerMode: boolean;
  onToggleBeginnerMode: () => void;
  favoritesCount: number;
  recentCount: number;
  searchHistoryCount: number;
  reports: CommandReport[];
  onClearFavorites: () => void;
  onClearRecent: () => void;
  onClearHistory: () => void;
  onClearReports: () => void;
  isOnline: boolean;
  isInstalled: boolean;
  isInstallable: boolean;
  onInstallApp: () => void;
  onOpenInstallGuide: () => void;
  hasServiceWorker: boolean;
  needRefresh: boolean;
  checkingUpdate: boolean;
  onCheckUpdate: () => Promise<boolean>;
  onApplyUpdate: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  onSetTheme,
  beginnerMode,
  onToggleBeginnerMode,
  favoritesCount,
  recentCount,
  searchHistoryCount,
  reports,
  onClearFavorites,
  onClearRecent,
  onClearHistory,
  onClearReports,
  isOnline,
  isInstalled,
  isInstallable,
  onInstallApp,
  onOpenInstallGuide,
  hasServiceWorker,
  needRefresh,
  checkingUpdate,
  onCheckUpdate,
  onApplyUpdate,
}) => {
  const [updateCheckMsg, setUpdateCheckMsg] = useState<string | null>(null);

  const handleCheckUpdate = async () => {
    setUpdateCheckMsg(null);
    const ok = await onCheckUpdate();
    if (!ok) {
      setUpdateCheckMsg('Service worker check is unavailable while offline or in preview.');
    } else if (!needRefresh) {
      setUpdateCheckMsg('You are running the latest cached version of LINUXHUB.');
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Customize appearance, learning mode, offline PWA installation, and local storage.
        </p>
      </div>

      {/* Appearance & Learning */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] divide-y divide-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Color Theme</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Switch between dark terminal slate and high-contrast light mode.
            </p>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>Dark</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>Light</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Beginner Mode</h2>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Prioritize Safe, beginner-friendly commands first in search and browsing.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleBeginnerMode}
            aria-pressed={beginnerMode}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors self-start sm:self-auto ${
              beginnerMode
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
            }`}
          >
            <span>{beginnerMode ? 'Enabled' : 'Disabled'}</span>
          </button>
        </div>
      </section>

      {/* PWA & Offline Cache */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Offline App & Updates (PWA)
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {ALL_COMMANDS.length.toLocaleString()} commands are bundled locally for offline access.
              Connection: <strong className="text-[var(--text-primary)]">{isOnline ? 'Online' : 'Offline'}</strong>
              {hasServiceWorker ? ' · Service Worker active' : ''}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isInstalled ? (
              <button
                type="button"
                onClick={isInstallable ? onInstallApp : onOpenInstallGuide}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Install LINUXHUB</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Installed as Standalone App</span>
              </span>
            )}

            {needRefresh ? (
              <button
                type="button"
                onClick={onApplyUpdate}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Apply Update</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckUpdate}
                disabled={checkingUpdate}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${checkingUpdate ? 'animate-spin' : ''}`} />
                <span>Check for Updates</span>
              </button>
            )}
          </div>
        </div>

        {updateCheckMsg && (
          <p className="text-xs text-[var(--text-secondary)]">{updateCheckMsg}</p>
        )}
      </section>

      {/* Keyboard Shortcuts */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Keyboard className="h-4 w-4 text-[var(--text-secondary)]" />
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">Keyboard Shortcuts</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 py-2">
            <span className="text-[var(--text-secondary)]">Focus Search</span>
            <kbd className="font-mono text-[var(--text-primary)]">Ctrl + K or /</kbd>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 py-2">
            <span className="text-[var(--text-secondary)]">Random Command</span>
            <kbd className="font-mono text-[var(--text-primary)]">R</kbd>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 py-2">
            <span className="text-[var(--text-secondary)]">Close Panel / Modal</span>
            <kbd className="font-mono text-[var(--text-primary)]">Esc</kbd>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 py-2">
            <span className="text-[var(--text-secondary)]">Toggle Theme</span>
            <kbd className="font-mono text-[var(--text-primary)]">T</kbd>
          </div>
        </div>
      </section>

      {/* Local Data Management */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-[var(--text-secondary)]" />
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            Local Storage Data
          </h2>
        </div>
        <div className="divide-y divide-[var(--border-subtle)] text-xs">
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">
              Saved Favorites (<span className="tabular-nums text-[var(--text-primary)]">{favoritesCount}</span>)
            </span>
            <button
              type="button"
              onClick={onClearFavorites}
              disabled={favoritesCount === 0}
              className="inline-flex items-center gap-1 text-[var(--danger)] hover:underline disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">
              Recently Viewed (<span className="tabular-nums text-[var(--text-primary)]">{recentCount}</span>)
            </span>
            <button
              type="button"
              onClick={onClearRecent}
              disabled={recentCount === 0}
              className="inline-flex items-center gap-1 text-[var(--danger)] hover:underline disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">
              Search History (<span className="tabular-nums text-[var(--text-primary)]">{searchHistoryCount}</span>)
            </span>
            <button
              type="button"
              onClick={onClearHistory}
              disabled={searchHistoryCount === 0}
              className="inline-flex items-center gap-1 text-[var(--danger)] hover:underline disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[var(--text-secondary)]">
              Saved Command Reports (<span className="tabular-nums text-[var(--text-primary)]">{reports.length}</span>)
            </span>
            <button
              type="button"
              onClick={onClearReports}
              disabled={reports.length === 0}
              className="inline-flex items-center gap-1 text-[var(--danger)] hover:underline disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
