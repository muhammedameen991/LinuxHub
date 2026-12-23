import React from 'react';
import { Download, RefreshCw, Terminal, WifiOff, X } from 'lucide-react';

interface OfflineIndicatorProps {
  isOnline: boolean;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ isOnline }) => {
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--warning-soft)] px-4 py-1.5 text-xs font-medium text-[var(--warning)]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Offline Mode — All cached commands, search, and favorites remain available.</span>
    </div>
  );
};

interface UpdateToastProps {
  needRefresh: boolean;
  onUpdate: () => void;
  onDismiss: () => void;
}

export const UpdateToast: React.FC<UpdateToastProps> = ({ needRefresh, onUpdate, onDismiss }) => {
  if (!needRefresh) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-16 right-4 z-50 flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 shadow-xl lg:bottom-5"
    >
      <RefreshCw className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <div className="text-xs">
        <p className="font-semibold text-[var(--text-primary)]">Update available</p>
        <p className="text-[var(--text-secondary)]">Your favorites and settings are preserved.</p>
      </div>
      <button
        type="button"
        onClick={onUpdate}
        className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
      >
        Update
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss update notification"
        className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

interface InstallBannerProps {
  isInstalled: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  dismissed: boolean;
  onInstall: () => void;
  onOpenGuide: () => void;
  onDismiss: () => void;
}

export const InstallPromptCard: React.FC<InstallBannerProps> = ({
  isInstalled,
  isInstallable,
  isIOS,
  dismissed,
  onInstall,
  onOpenGuide,
  onDismiss,
}) => {
  if (isInstalled || dismissed) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[#090B0F]">
          <Terminal className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Install LINUXHUB</h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Run as a standalone desktop or mobile app with instant offline access to 1,000+ commands.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-md px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
        >
          Not now
        </button>
        <button
          type="button"
          onClick={isInstallable ? onInstall : onOpenGuide}
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{isIOS ? 'Install on iOS' : 'Install App'}</span>
        </button>
      </div>
    </div>
  );
};

interface InstallGuideModalProps {
  open: boolean;
  isIOS: boolean;
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({ open, isIOS, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
    >
      <div
        className="w-full max-w-md rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[#090B0F]">
              <Terminal className="h-4 w-4 text-[#22C55E]" />
            </div>
            <h3 id="install-guide-title" className="text-base font-semibold text-[var(--text-primary)]">
              Install LINUXHUB
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="rounded-md p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {isIOS ? (
          <ol className="space-y-2.5 text-sm text-[var(--text-secondary)] list-decimal pl-5">
            <li>
              Tap the <strong className="text-[var(--text-primary)]">Share</strong> icon in Safari’s toolbar.
            </li>
            <li>
              Scroll down and tap <strong className="text-[var(--text-primary)]">Add to Home Screen</strong>.
            </li>
            <li>
              Tap <strong className="text-[var(--text-primary)]">Add</strong> to launch LINUXHUB full-screen offline.
            </li>
          </ol>
        ) : (
          <div className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <p className="font-semibold text-[var(--text-primary)] mb-1">
                Chrome / Chromium / Brave / Edge (Linux & Android)
              </p>
              <p>
                Click the install icon in the address bar (or open Browser Menu → <strong>Cast, save, and share</strong> / <strong>Install LINUXHUB</strong>).
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <p className="font-semibold text-[var(--text-primary)] mb-1">
                Firefox on Linux Mint / Desktop
              </p>
              <p>
                All commands and search are already cached offline by the service worker. Bookmark this page or use Firefox’s PWA / Web App shortcut tool for standalone launch.
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
