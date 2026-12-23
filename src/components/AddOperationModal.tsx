import {Plus, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {ALGORITHMS} from '../algorithms/registry';
import type {AlgorithmCategory, AlgorithmDefinition} from '../algorithms/types';

interface AddOperationModalProps {
  open: boolean;
  onClose: () => void;
  onSelectOperation: (algorithm: AlgorithmDefinition) => void;
}

const CATEGORIES: Array<'All' | AlgorithmCategory> = ['All', 'Cipher', 'Encoding', 'Bitwise', 'Text'];

export function AddOperationModal({open, onClose, onSelectOperation}: AddOperationModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | AlgorithmCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALGORITHMS.filter((algo) => {
      const matchesCategory = selectedCategory === 'All' || algo.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        algo.name.toLowerCase().includes(q) ||
        algo.summary.toLowerCase().includes(q) ||
        algo.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  if (!open) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 z-50 d-flex align-items-center justify-content-center bg-backdrop-ctp p-3 backdrop-blur-2px"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-op-title"
      onClick={onClose}
    >
      <div
        className="d-flex cf-modal-82vh w-100 max-w-2xl flex-column overflow-hidden rounded-xl border border-ctp-surface0 bg-ctp-base shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between border-bottom border-ctp-surface0 px-20px py-3">
          <div>
            <h2 id="add-op-title" className="font-display fs-base fw-bold text-ctp-text">
              Add Operation to Recipe
            </h2>
            <p className="mt-1 fs-xs text-ctp-subtext0">
              {ALGORITHMS.length} plugged-in modules · Select an algorithm to append it to your pipeline
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close operations menu"
            className="rounded-3 p-1-5 text-ctp-subtext0 cf-hover-surface0-solid"
          >
            <X className="icon-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="d-flex flex-column gap-12px border-bottom border-ctp-surface0 bg-ctp-mantle-70 px-20px py-3-5 flex-sm-row align-items-sm-center justify-content-sm-between">
          <div className="position-relative flex-grow-1">
            <Search className="position-absolute cf-search-icon icon-3-5 text-ctp-overlay2" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search algorithms..."
              aria-label="Search algorithms"
              className="w-100 rounded-3 bg-ctp-base py-2 pe-3 cf-search-input fs-xs cf-field"
            />
          </div>

          <div className="d-flex flex-wrap gap-1">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-2 px-2-5 py-1-5 fs-xs fw-medium text-nowrap flex-shrink-0 ${
                  selectedCategory === category
                    ? 'bg-ctp-text text-ctp-base'
                    : 'bg-ctp-base text-ctp-subtext0 border border-ctp-surface0 cf-hover-text'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Algorithm Options */}
        <div className="flex-grow-1 cf-divide-y overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-4 text-center fs-xs text-ctp-subtext0">
              No operations match "{query}".
            </div>
          ) : (
            filtered.map((algo) => (
              <div
                key={algo.id}
                className="d-flex align-items-center justify-content-between gap-3 px-20px py-3-5 cf-hover-mantle"
              >
                <div className="min-w-0">
                  <div className="d-flex align-items-baseline gap-2">
                    <h3 className="fs-sm fw-semibold text-ctp-text">{algo.name}</h3>
                    <span className="fs-xs text-ctp-subtext0">
                      {algo.category} · {algo.animationPattern}
                    </span>
                  </div>
                  <p className="mt-1 fs-xs text-ctp-subtext0">{algo.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectOperation(algo);
                    onClose();
                  }}
                  className="d-inline-flex align-items-center gap-1-5 rounded-3 cf-btn-primary px-12px py-2 fs-xs fw-semibold text-nowrap flex-shrink-0"
                >
                  <Plus className="icon-3-5" />
                  <span>Add</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
