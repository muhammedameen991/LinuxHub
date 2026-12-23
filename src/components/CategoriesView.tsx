import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { CategoryInfo } from '../types/command';
import { ALL_COMMANDS, CATEGORIES, CATEGORY_COUNTS } from '../data';

interface CategoriesViewProps {
  onSelectCategory: (slug: string) => void;
}

const GROUPS: Array<'All' | CategoryInfo['group']> = [
  'All',
  'Core & Files',
  'Users & Permissions',
  'Hardware & System',
  'Networking & Security',
  'Packages & Desktop',
  'Boot, Kernel & Logs',
  'Search, Text & Shell',
  'Dev & Automation',
];

export const CategoriesView: React.FC<CategoriesViewProps> = ({ onSelectCategory }) => {
  const [groupFilter, setGroupFilter] = useState<'All' | CategoryInfo['group']>('All');
  const [filterText, setFilterText] = useState('');

  const filteredCategories = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (groupFilter !== 'All' && cat.group !== groupFilter) return false;
      if (q) {
        return (
          cat.name.toLowerCase().includes(q) ||
          cat.description.toLowerCase().includes(q) ||
          cat.group.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [groupFilter, filterText]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">
            All {CATEGORIES.length} Categories
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Browse <span className="tabular-nums">{ALL_COMMANDS.length.toLocaleString()}</span> Linux commands organized by topic.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 sm:w-64">
          <Search className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
          <input
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter categories"
            className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
      </div>

      {/* Group Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {GROUPS.map((grp) => (
          <button
            key={grp}
            type="button"
            onClick={() => setGroupFilter(grp)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              groupFilter === grp
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {grp}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredCategories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-left hover:border-[var(--border-strong)] transition-colors duration-150"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--text-muted)] tabular-nums">
                  {String(cat.id).padStart(2, '0')}. {cat.group}
                </span>
                <span className="tabular-nums text-xs font-medium text-[var(--accent)]">
                  {CATEGORY_COUNTS[cat.slug] ?? 0} cmds
                </span>
              </div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">{cat.name}</h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
              {cat.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
