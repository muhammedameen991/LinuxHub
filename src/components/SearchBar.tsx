import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Search, Terminal, X } from 'lucide-react';
import type { CategoryInfo, CommandEntry } from '../types/command';
import { ALL_COMMANDS, CATEGORIES } from '../data';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmitSearch: (query: string) => void;
  onSelectCommand: (cmd: CommandEntry) => void;
  onSelectCategory: (categorySlug: string) => void;
  searchHistory: string[];
  onClearHistory: () => void;
  placeholder?: string;
  large?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmitSearch,
  onSelectCommand,
  onSelectCategory,
  searchHistory,
  onClearHistory,
  placeholder = 'Search 1,000+ Linux commands, flags, or keywords...',
  large = false,
  inputRef,
}) => {
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (q.length < 2) return { commands: [] as CommandEntry[], categories: [] as CategoryInfo[] };

    const matchedCategories = CATEGORIES.filter((c) =>
      c.name.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedCommands: CommandEntry[] = [];
    for (const cmd of ALL_COMMANDS) {
      if (
        cmd.title.toLowerCase().includes(q) ||
        cmd.command.toLowerCase().includes(q) ||
        cmd.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        matchedCommands.push(cmd);
        if (matchedCommands.length >= 6) break;
      }
    }

    return { commands: matchedCommands, categories: matchedCategories };
  }, [value]);

  const showDropdown =
    focused &&
    ((value.trim().length >= 2 &&
      (suggestions.commands.length > 0 || suggestions.categories.length > 0)) ||
      (value.trim().length === 0 && searchHistory.length > 0));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      setFocused(false);
      onSubmitSearch(value.trim());
    } else if (e.key === 'Escape') {
      setFocused(false);
      (e.currentTarget as HTMLInputElement).blur();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={`flex items-center gap-2.5 rounded-lg border transition-colors duration-150 ${
          focused
            ? 'border-[var(--accent)] bg-[var(--bg-card)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
        } ${large ? 'px-4 py-3' : 'px-3 py-2'}`}
      >
        <Search
          className={`${large ? 'h-5 w-5' : 'h-4 w-4'} shrink-0 text-[var(--text-secondary)]`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search Linux commands"
          className={`w-full min-w-0 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none ${
            large ? 'text-sm sm:text-base' : 'text-sm'
          }`}
        />

        {value ? (
          <button
            type="button"
            onClick={() => {
              onChange('');
              inputRef?.current?.focus();
            }}
            aria-label="Clear search query"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex shrink-0 items-center gap-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            Ctrl K
          </kbd>
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-xl">
          {value.trim().length === 0 ? (
            <div className="p-2">
              <div className="flex items-center justify-between px-2.5 py-1.5">
                <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Recent Searches
                </span>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-0.5">
                {searchHistory.slice(0, 6).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      onChange(term);
                      onSubmitSearch(term);
                      setFocused(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="truncate">{term}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto p-2 space-y-2">
              {suggestions.categories.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    Categories
                  </p>
                  {suggestions.categories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.slug);
                        setFocused(false);
                      }}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">Browse category</span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.commands.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    Matching Commands
                  </p>
                  {suggestions.commands.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => {
                        onSelectCommand(cmd);
                        onSubmitSearch(value.trim());
                        setFocused(false);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left hover:bg-[var(--bg-surface-muted)] transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                            {cmd.title}
                          </p>
                          <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                            {cmd.command}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] text-[var(--text-muted)]">
                        {cmd.categoryName}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
