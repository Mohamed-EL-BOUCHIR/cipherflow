import {ArrowRight, Trash2} from 'lucide-react';
import {ALGORITHM_MAP, PRESET_RECIPES} from '../algorithms/registry';
import type {PresetRecipe} from '../algorithms/types';

interface PresetsViewProps {
  savedRecipes: PresetRecipe[];
  onLoadPreset: (preset: PresetRecipe) => void;
  onDeleteSavedRecipe: (id: string) => void;
  onBackToWorkbench: () => void;
}

function RecipeCard({
  recipe,
  onLoad,
  onDelete,
}: {
  recipe: PresetRecipe;
  onLoad: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="d-flex h-100 flex-column justify-content-between rounded-xl border border-ctp-surface0 bg-ctp-base p-20px">
      <div>
        <div className="d-flex align-items-start justify-content-between gap-2">
          <h3 className="font-display fs-base fw-semibold text-ctp-text">{recipe.name}</h3>
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Delete recipe ${recipe.name}`}
              className="rounded-1 p-1 text-ctp-overlay2 cf-hover-red-soft"
            >
              <Trash2 className="icon-4" />
            </button>
          )}
        </div>
        <p className="mt-1 pt-1 fs-xs lh-relaxed text-ctp-subtext0">
          {recipe.description || `${recipe.steps.length} chained operations.`}
        </p>

        <div className="mt-3 d-flex flex-column gap-1-5 border-top border-ctp-surface0 pt-12px">
          <span className="fs-11 fw-medium text-ctp-subtext0">
            Input: <code className="font-monospace text-ctp-text">"{recipe.sampleInput}"</code>
            {recipe.mode === 'decrypt' ? ' · Decrypt mode' : ''}
          </span>
          <div className="d-flex flex-wrap align-items-center gap-1-5 fs-xs fw-medium text-ctp-text">
            {recipe.steps.map((s, idx) => (
              <span key={idx} className="d-inline-flex align-items-center gap-1-5">
                <span>{ALGORITHM_MAP[s.algorithmId]?.name ?? s.algorithmId}</span>
                {idx < recipe.steps.length - 1 && (
                  <ArrowRight className="icon-3 text-ctp-overlay2" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onLoad}
        className="mt-4 w-100 rounded-3 cf-btn-dark px-3 py-2 fs-xs fw-semibold"
      >
        Load Recipe
      </button>
    </div>
  );
}

export function PresetsView({
  savedRecipes,
  onLoadPreset,
  onDeleteSavedRecipe,
  onBackToWorkbench,
}: PresetsViewProps) {
  return (
    <div className="mx-auto d-flex cf-container flex-column gap-4 p-4">
      <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-3 border-bottom border-ctp-surface0 pb-3">
        <div>
          <h1 className="font-display fs-2xl fw-bold text-ctp-text">Recipes</h1>
          <p className="mt-1 fs-sm text-ctp-subtext0">
            Load saved operation chains or starter examples directly into the animated workbench.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToWorkbench}
          className="fs-sm fw-medium text-ctp-blue text-nowrap flex-shrink-0"
        >
          Back to Workbench
        </button>
      </div>

      {/* User Saved Recipes */}
      <section className="d-flex flex-column gap-12px">
        <div className="d-flex align-items-baseline justify-content-between">
          <h2 className="font-display fs-base fw-semibold text-ctp-text">Saved Recipes</h2>
          <span className="fs-xs text-ctp-subtext0 tabular-nums">{savedRecipes.length} saved</span>
        </div>

        {savedRecipes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-ctp-surface0 bg-ctp-base p-4 text-center fs-xs text-ctp-subtext0">
            No custom recipes saved yet. Chain operations in the Workbench and click <span className="fw-semibold text-ctp-subtext1">Save as Recipe</span> to store them here.
          </div>
        ) : (
          <div className="row g-3">
            {savedRecipes.map((recipe) => (
              <div className="col-12 col-md-4" key={recipe.id}>
                <RecipeCard
                  recipe={recipe}
                  onLoad={() => onLoadPreset(recipe)}
                  onDelete={() => onDeleteSavedRecipe(recipe.id)}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Built-in Starter Recipes */}
      <section className="d-flex flex-column gap-12px">
        <div className="d-flex align-items-baseline justify-content-between">
          <h2 className="font-display fs-base fw-semibold text-ctp-text">Built-in Examples</h2>
          <span className="fs-xs text-ctp-subtext0 tabular-nums">{PRESET_RECIPES.length} starters</span>
        </div>

        <div className="row g-3">
          {PRESET_RECIPES.map((preset) => (
            <div className="col-12 col-md-4" key={preset.id}>
              <RecipeCard
                recipe={preset}
                onLoad={() => onLoadPreset(preset)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
