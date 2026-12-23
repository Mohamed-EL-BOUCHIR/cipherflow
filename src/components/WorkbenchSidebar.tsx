import {
  BookMarked,
  ChevronDown,
  Cpu,
  GripVertical,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {ALGORITHMS, PRESET_RECIPES} from '../algorithms/registry';
import type {AlgorithmDefinition, PresetRecipe} from '../algorithms/types';

export const DRAG_OP_MIME = 'application/x-cipherflow-op';
export const DRAG_RECIPE_MIME = 'application/x-cipherflow-recipe';

interface WorkbenchSidebarProps {
  savedRecipes: PresetRecipe[];
  recipeDropMode: 'replace' | 'add';
  onChangeRecipeDropMode: (mode: 'replace' | 'add') => void;
  onAddOperation: (algorithm: AlgorithmDefinition) => void;
  onLoadPreset: (preset: PresetRecipe) => void;
  onDeleteSavedRecipe: (id: string) => void;
}

export function WorkbenchSidebar({
  savedRecipes,
  recipeDropMode,
  onChangeRecipeDropMode,
  onAddOperation,
  onLoadPreset,
  onDeleteSavedRecipe,
}: WorkbenchSidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [operationsOpen, setOperationsOpen] = useState(true);
  const [recipesOpen, setRecipesOpen] = useState(true);
  const [query, setQuery] = useState('');

  const filteredAlgorithms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALGORITHMS;
    return ALGORITHMS.filter(
      (algo) =>
        algo.name.toLowerCase().includes(q) ||
        algo.category.toLowerCase().includes(q) ||
        algo.summary.toLowerCase().includes(q),
    );
  }, [query]);

  const allRecipes = useMemo(() => [...savedRecipes, ...PRESET_RECIPES], [savedRecipes]);

  // Retracted rail state
  if (!sidebarOpen) {
    return (
      <aside
        data-tour="sidebar"
        aria-label="Workbench sidebar (collapsed)"
        className="cf-sidebar-rail d-flex flex-shrink-0 flex-row align-items-center justify-content-between gap-2 px-12px py-2 flex-lg-column justify-content-lg-start px-lg-0 py-lg-3"
      >
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          title="Expand sidebar"
          aria-label="Expand sidebar"
          className="d-inline-flex btn-square-8 align-items-center justify-content-center rounded-3 text-ctp-subtext0 cf-hover-surface0"
        >
          <PanelLeftOpen className="icon-4" />
        </button>

        <div className="d-flex align-items-center gap-2 mt-lg-2 flex-lg-column">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setOperationsOpen(true);
            }}
            title={`Operations (${ALGORITHMS.length})`}
            aria-label="Open Operations section"
            className="d-inline-flex btn-square-8 align-items-center justify-content-center rounded-3 text-ctp-subtext0 cf-hover-surface0 cf-hover-blue"
          >
            <Cpu className="icon-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setRecipesOpen(true);
            }}
            title={`Recipes (${allRecipes.length})`}
            aria-label="Open Recipes section"
            className="d-inline-flex btn-square-8 align-items-center justify-content-center rounded-3 text-ctp-subtext0 cf-hover-surface0 cf-hover-blue"
          >
            <BookMarked className="icon-4" />
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      data-tour="sidebar"
      aria-label="Workbench sidebar"
      className="cf-sidebar d-flex flex-shrink-0 flex-column"
    >
      {/* Sidebar Header */}
      <div className="d-flex align-items-center justify-content-between border-bottom border-ctp-surface0 px-3 py-2-5">
        <span className="font-monospace fs-2xs fw-semibold text-uppercase tracking-kicker text-ctp-overlay2">
          Library
        </span>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
          className="d-inline-flex btn-square-7 align-items-center justify-content-center rounded-2 text-ctp-subtext0 cf-hover-surface0"
        >
          <PanelLeftClose className="icon-4" />
        </button>
      </div>

      {/* Scrollable Sections */}
      <div className="flex-grow-1 cf-divide-y overflow-y-auto">
        {/* Retractable Section 1: Operations */}
        <div data-tour="operations">
          <button
            type="button"
            onClick={() => setOperationsOpen((prev) => !prev)}
            aria-expanded={operationsOpen}
            className="d-flex w-100 align-items-center justify-content-between px-3 py-12px text-start cf-hover-mantle-60"
          >
            <span className="d-flex align-items-center gap-2">
              <Cpu className="icon-3-5 text-ctp-blue" />
              <span className="font-display fs-xs fw-semibold text-ctp-text">Operations</span>
              <span className="rounded-pill bg-ctp-surface0-70 px-1-5 py-0-5 font-monospace fs-2xs text-ctp-subtext0 tabular-nums">
                {ALGORITHMS.length}
              </span>
            </span>
            <ChevronDown
              className={`icon-3-5 text-ctp-subtext0 chevron-transition ${
                operationsOpen ? 'rotate-0' : 'rotate-neg-90'
              }`}
            />
          </button>

          {operationsOpen && (
            <div className="px-12px pb-3">
              <div className="position-relative mb-2-5">
                <Search className="position-absolute cf-search-icon icon-3-5 text-ctp-overlay2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter operations..."
                  aria-label="Filter operations"
                  className="w-100 rounded-3 bg-ctp-mantle py-1-5 pe-2-5 cf-search-input fs-xs cf-field"
                />
              </div>

              {filteredAlgorithms.length === 0 ? (
                <p className="py-12px text-center fs-xs text-ctp-subtext0">
                  No operations match "{query}".
                </p>
              ) : (
                <ul className="d-flex flex-column gap-1-5">
                  {filteredAlgorithms.map((algo) => (
                    <li
                      key={algo.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData(DRAG_OP_MIME, algo.id);
                        e.dataTransfer.effectAllowed = 'copy';
                      }}
                      className="cf-sidebar-item d-flex align-items-center justify-content-between gap-2 rounded-3 px-2-5 py-2"
                    >
                      <div className="d-flex min-w-0 align-items-center gap-2">
                        <GripVertical className="cf-grip-icon icon-3-5 flex-shrink-0 text-ctp-overlay1" />
                        <div className="min-w-0">
                          <div className="text-truncate fs-xs fw-semibold text-ctp-text">{algo.name}</div>
                          <div className="font-monospace fs-2xs text-ctp-overlay2">{algo.category}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddOperation(algo)}
                        title={`Add ${algo.name}`}
                        aria-label={`Add ${algo.name} to recipe`}
                        className="d-inline-flex btn-square-6 flex-shrink-0 align-items-center justify-content-center rounded-2 cf-btn-add-op"
                      >
                        <Plus className="icon-3-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Retractable Section 2: Recipes (below Operations) */}
        <div data-tour="recipes">
          <button
            type="button"
            onClick={() => setRecipesOpen((prev) => !prev)}
            aria-expanded={recipesOpen}
            className="d-flex w-100 align-items-center justify-content-between px-3 py-12px text-start cf-hover-mantle-60"
          >
            <span className="d-flex align-items-center gap-2">
              <BookMarked className="icon-3-5 text-ctp-blue" />
              <span className="font-display fs-xs fw-semibold text-ctp-text">Recipes</span>
              <span className="rounded-pill bg-ctp-surface0-70 px-1-5 py-0-5 font-monospace fs-2xs text-ctp-subtext0 tabular-nums">
                {allRecipes.length}
              </span>
            </span>
            <ChevronDown
              className={`icon-3-5 text-ctp-subtext0 chevron-transition ${
                recipesOpen ? 'rotate-0' : 'rotate-neg-90'
              }`}
            />
          </button>

          {recipesOpen && (
            <div className="px-12px pb-3">
              {/* Replace / Add mode toggle */}
              <div data-tour="recipe-mode" className="mb-2-5 d-flex align-items-center justify-content-between gap-2">
                <span className="fs-11 text-ctp-subtext0">On drop / click</span>
                <div className="d-inline-flex rounded-2 bg-ctp-surface0-70 p-0-5">
                  <button
                    type="button"
                    onClick={() => onChangeRecipeDropMode('replace')}
                    className={`rounded-1 px-2 py-0-5 fs-11 fw-medium ${
                      recipeDropMode === 'replace'
                        ? 'bg-ctp-base text-ctp-text shadow-sm'
                        : 'text-ctp-subtext0 cf-hover-text'
                    }`}
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeRecipeDropMode('add')}
                    className={`rounded-1 px-2 py-0-5 fs-11 fw-medium ${
                      recipeDropMode === 'add'
                        ? 'bg-ctp-blue text-ctp-base shadow-sm'
                        : 'text-ctp-subtext0 cf-hover-text'
                    }`}
                  >
                    Add
                  </button>
                </div>
              </div>

              <ul className="d-flex flex-column gap-1-5">
                {allRecipes.map((recipe) => (
                  <li
                    key={recipe.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData(DRAG_RECIPE_MIME, recipe.id);
                      e.dataTransfer.effectAllowed = 'copy';
                    }}
                    className="cf-sidebar-item d-flex align-items-center justify-content-between gap-2 rounded-3 px-2-5 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => onLoadPreset(recipe)}
                      className="d-flex min-w-0 flex-grow-1 align-items-center gap-2 text-start"
                      title={recipe.description}
                    >
                      <GripVertical className="cf-grip-icon icon-3-5 flex-shrink-0 text-ctp-overlay1" />
                      <div className="min-w-0">
                        <div className="text-truncate fs-xs fw-semibold text-ctp-text">{recipe.name}</div>
                        <div className="text-truncate font-monospace fs-2xs text-ctp-overlay2">
                          {recipe.steps.length} {recipe.steps.length === 1 ? 'step' : 'steps'}
                          {recipe.isCustom ? ' · Saved' : ' · Preset'}
                        </div>
                      </div>
                    </button>

                    {recipe.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteSavedRecipe(recipe.id)}
                        title={`Delete ${recipe.name}`}
                        aria-label={`Delete ${recipe.name}`}
                        className="rounded-1 p-1 text-ctp-subtext0 cf-hover-red-soft"
                      >
                        <Trash2 className="icon-3" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
