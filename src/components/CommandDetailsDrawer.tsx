import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Flag,
  Share2,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import type { CommandEntry, CommandReport } from '../types/command';
import { getRelatedCommands } from '../data';
import { RiskIndicator } from './CommandCard';

interface CommandDetailsDrawerProps {
  command: CommandEntry | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onCopy: (cmd: CommandEntry, customText?: string) => void;
  onSubmitReport: (report: Omit<CommandReport, 'id' | 'createdAt'>) => void;
}

export const CommandDetailsDrawer: React.FC<CommandDetailsDrawerProps> = ({
  command,
  isFavorite,
  onClose,
  onToggleFavorite,
  onSelectCommand,
  onCopy,
  onSubmitReport,
}) => {
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedExampleIdx, setCopiedExampleIdx] = useState<number | null>(null);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportReason, setReportReason] = useState('Outdated or deprecated flag');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  useEffect(() => {
    setCopiedMain(false);
    setCopiedExampleIdx(null);
    setSharedFeedback(false);
    setShowReportForm(false);
    setReportDetails('');
    setReportSubmitted(false);
  }, [command?.id]);

  useEffect(() => {
    if (!command) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [command, onClose]);

  if (!command) return null;

  const related = getRelatedCommands(command, 4);

  const handleCopyMain = () => {
    onCopy(command);
    setCopiedMain(true);
    window.setTimeout(() => setCopiedMain(false), 1600);
  };

  const handleCopyExample = (text: string, idx: number) => {
    onCopy(command, text);
    setCopiedExampleIdx(idx);
    window.setTimeout(() => setCopiedExampleIdx(null), 1600);
  };

  const handleShare = async () => {
    const shareText = `${command.title}\n${command.command}\n— ${command.description} (via LINUXHUB)`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `LINUXHUB: ${command.title}`,
          text: shareText,
          url: `${window.location.origin}/?cmd=${encodeURIComponent(command.id)}`,
        });
        return;
      }
    } catch {
      // Fallback to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setSharedFeedback(true);
      window.setTimeout(() => setSharedFeedback(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport({
      commandId: command.id,
      commandTitle: command.title,
      commandText: command.command,
      reason: reportReason,
      details: reportDetails.trim() || 'No additional notes provided.',
    });
    setReportSubmitted(true);
    setShowReportForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-command-title"
    >
      <aside
        className="flex h-full w-full max-w-xl flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{command.categoryName}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <span>{command.operating_system}</span>
              {command.isSudo && (
                <>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                  <span className="font-mono text-[var(--warning)]">requires sudo</span>
                </>
              )}
            </div>
            <h2
              id="drawer-command-title"
              className="text-lg font-semibold leading-snug text-[var(--text-primary)]"
            >
              {command.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(command.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Star
                className={`h-4 w-4 ${isFavorite ? 'fill-[var(--warning)] text-[var(--warning)]' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share command"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              {sharedFeedback ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details panel"
              className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Risk & Command Box */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Terminal Command
              </span>
              <RiskIndicator risk={command.risk} />
            </div>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-terminal)] p-3.5">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <code className="overflow-x-auto whitespace-nowrap font-mono text-sm text-[var(--text-primary)]">
                  {command.command}
                </code>
              </div>
              <button
                type="button"
                onClick={handleCopyMain}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                {copiedMain ? (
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
          </div>

          {/* Risk Warning Callout (no thick left border) */}
          {command.riskWarning && (
            <div
              className={`rounded-lg border p-3.5 text-sm ${
                command.risk === 'Advanced'
                  ? 'border-[var(--danger)]/30 bg-[var(--danger-soft)]'
                  : 'border-[var(--warning)]/30 bg-[var(--warning-soft)]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    command.risk === 'Advanced' ? 'text-[var(--danger)]' : 'text-[var(--warning)]'
                  }`}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium text-[var(--text-primary)]">
                    {command.risk === 'Advanced' ? 'Safety & Impact Warning' : 'Caution Notice'}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {command.riskWarning}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Description & Explanation */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Summary
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {command.description}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                How It Works
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {command.explanation}
              </p>
            </div>
          </div>

          {/* Syntax */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Syntax
            </h3>
            <pre className="overflow-x-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-terminal)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]">
              {command.syntax}
            </pre>
          </div>

          {/* Examples */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-2">
              Practical Examples
            </h3>
            <div className="space-y-2">
              {command.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-terminal)] px-3 py-2"
                >
                  <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-[var(--text-primary)]">
                    {ex}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyExample(ex, idx)}
                    className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {copiedExampleIdx === idx ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent)]" />
                        <span className="text-[var(--accent)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tags (Zero-Pill clean unboxed inline text) */}
          <div>
            <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-1">
              Keywords
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {command.tags.join(' · ')}
            </p>
          </div>

          {/* Related Commands */}
          {related.length > 0 && (
            <div className="border-t border-[var(--border-subtle)] pt-5">
              <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-3">
                Related Commands
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectCommand(rel)}
                    className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5 text-left hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        {rel.title}
                      </p>
                      <p className="truncate font-mono text-xs text-[var(--text-secondary)]">
                        {rel.command}
                      </p>
                    </div>
                    <RiskIndicator risk={rel.risk} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Report Incorrect Command */}
          <div className="border-t border-[var(--border-subtle)] pt-4">
            {reportSubmitted ? (
              <p className="text-xs text-[var(--accent)]">
                Report saved locally. You can review or export submitted reports in Settings.
              </p>
            ) : !showReportForm ? (
              <button
                type="button"
                onClick={() => setShowReportForm(true)}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Report incorrect command or syntax</span>
              </button>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    Report Issue
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowReportForm(false)}
                    className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Cancel
                  </button>
                </div>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  aria-label="Report reason"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                >
                  <option>Outdated or deprecated flag</option>
                  <option>Syntax error or typo</option>
                  <option>Risk label should be higher</option>
                  <option>Incorrect distribution label</option>
                </select>
                <textarea
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  rows={2}
                  placeholder="Describe the correction or suggested flag..."
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Save Report
                </button>
              </form>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
