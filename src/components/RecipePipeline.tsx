import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Check,
  Eye,
  EyeOff,
  GripVertical,
  Lock,
  Trash2,
  Unlock,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import type {ExecutedStep} from '../algorithms/types';
import {DRAG_OP_MIME, DRAG_RECIPE_MIME} from './WorkbenchSidebar';

const DRAG_STEP_MIME = 'application/x-cipherflow-step';

interface RecipePipelineProps {
  executedSteps: ExecutedStep[];
  activeStepIndex: number;
  isDecryptMode: boolean;
  onToggleDecryptMode: (decrypt: boolean) => void;
  onReverseOperations: () => void;
  onSelectStep: (index: number) => void;
  onUpdateParam: (instanceId: string, key: string, value: any) => void;
  onToggleStep: (instanceId: string) => void;
  onMoveStep: (index: number, direction: -1 | 1) => void;
  onReorderStep: (fromIndex: number, toIndex: number) => void;
  onDropAlgorithm: (algorithmId: string, insertIndex?: number) => void;
  onDropRecipe: (recipeId: string, insertIndex?: number) => void;
  onRemoveStep: (instanceId: string) => void;
  onClearRecipe: () => void;
  onSaveRecipe: (name: string, description: string) => void;
}

function truncateMiddle(text: string, max = 14): string {
  if (!text) return '""';
  if (text.length <= max) return text;
  return `${text.slice(0, max - 3)}...`;
}

export function RecipePipeline({
  executedSteps,
  activeStepIndex,
  isDecryptMode,
  onToggleDecryptMode,
  onReverseOperations,
  onSelectStep,
  onUpdateParam,
  onToggleStep,
  onMoveStep,
  onReorderStep,
  onDropAlgorithm,
  onDropRecipe,
  onRemoveStep,
  onClearRecipe,
  onSaveRecipe,
}: RecipePipelineProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [recipeName, setRecipeName] = useState('');
  const [recipeDesc, setRecipeDesc] = useState('');
  const [justSavedName, setJustSavedName] = useState<string | null>(null);
  const [isContainerDragOver, setIsContainerDragOver] = useState(false);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  function handleContainerDragOver(e: React.DragEvent) {
    const types = e.dataTransfer.types;
    if (types.includes(DRAG_OP_MIME) || types.includes(DRAG_RECIPE_MIME) || types.includes(DRAG_STEP_MIME)) {
      e.preventDefault();
      e.dataTransfer.dropEffect = types.includes(DRAG_STEP_MIME) ? 'move' : 'copy';
      setIsContainerDragOver(true);
    }
  }

  function handleContainerDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsContainerDragOver(false);
    setDragOverIdx(null);

    const recipeId = e.dataTransfer.getData(DRAG_RECIPE_MIME);
    if (recipeId) {
      onDropRecipe(recipeId);
      return;
    }

    const opId = e.dataTransfer.getData(DRAG_OP_MIME);
    if (opId) {
      onDropAlgorithm(opId);
      return;
    }

    const stepStr = e.dataTransfer.getData(DRAG_STEP_MIME);
    if (stepStr !== '' && !isDecryptMode) {
      const fromIdx = Number(stepStr);
      if (!Number.isNaN(fromIdx) && executedSteps.length > 0) {
        onReorderStep(fromIdx, executedSteps.length - 1);
      }
    }
  }

  function handleConfirmSave(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = recipeName.trim();
    if (!trimmed) return;
    onSaveRecipe(trimmed, recipeDesc.trim());
    setJustSavedName(trimmed);
    setRecipeName('');
    setRecipeDesc('');
    setIsSaving(false);
    window.setTimeout(() => setJustSavedName(null), 3500);
  }

  return (
    <section
      data-tour="pipeline"
      onDragOver={handleContainerDragOver}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsContainerDragOver(false);
          setDragOverIdx(null);
        }
      }}
      onDrop={handleContainerDrop}
      className={`rounded-xl border bg-ctp-base p-3 ${
        isContainerDragOver ? 'border-ctp-blue ring-ctp-blue-25' : 'border-ctp-surface0'
      }`}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-12px pb-12px">
        <div className="d-flex flex-wrap align-items-baseline gap-12px">
          <h2 className="font-display fs-sm fw-semibold text-ctp-text">Recipe</h2>
          <span className="fs-xs text-ctp-subtext0 tabular-nums">
            {executedSteps.length} {executedSteps.length === 1 ? 'operation' : 'operations'}
            {isDecryptMode ? ' · Decrypting in reverse execution order' : ' · Executing left to right'}
          </span>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          {justSavedName && (
            <span className="d-inline-flex align-items-center gap-1 fs-xs fw-medium text-ctp-green">
              <Check className="icon-3-5" />
              <span>Saved "{justSavedName}"</span>
            </span>
          )}

          {executedSteps.length > 0 && (
            <>
              {/* Encrypt / Decrypt Mode Toggle */}
              <div data-tour="decrypt-toggle" className="d-flex align-items-center gap-0-5 rounded-2 bg-ctp-surface0 p-0-5">
                <button
                  type="button"
                  onClick={() => onToggleDecryptMode(false)}
                  className={`d-inline-flex align-items-center gap-1 rounded-1 px-2-5 py-1 fs-xs fw-medium text-nowrap ${
                    !isDecryptMode ? 'bg-ctp-base text-ctp-text shadow-sm' : 'text-ctp-subtext0 cf-hover-text'
                  }`}
                >
                  <Lock className="icon-3" />
                  <span>Encrypt</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleDecryptMode(true)}
                  className={`d-inline-flex align-items-center gap-1 rounded-1 px-2-5 py-1 fs-xs fw-medium text-nowrap ${
                    isDecryptMode ? 'bg-ctp-peach text-ctp-base shadow-sm' : 'text-ctp-subtext0 cf-hover-text'
                  }`}
                >
                  <Unlock className="icon-3" />
                  <span>Decrypt</span>
                </button>
              </div>

              {/* Reverse Operations Order */}
              {executedSteps.length > 1 && (
                <button
                  type="button"
                  data-tour="reverse-order"
                  onClick={onReverseOperations}
                  title="Reverse the order of operations in this recipe"
                  className="d-inline-flex align-items-center gap-1-5 rounded-2 border border-ctp-surface0 bg-ctp-base px-2-5 py-1-5 fs-xs fw-medium text-ctp-subtext1 cf-hover-mantle text-nowrap flex-shrink-0"
                >
                  <ArrowLeftRight className="icon-3-5 text-ctp-subtext0" />
                  <span>Reverse Order</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsSaving((prev) => !prev);
                  setJustSavedName(null);
                }}
                data-tour="save-recipe"
                className="d-inline-flex align-items-center gap-1-5 rounded-2 cf-btn-soft-blue px-2-5 py-1-5 fs-xs fw-semibold text-nowrap flex-shrink-0"
              >
                <Bookmark className="icon-3-5" />
                <span>Save as Recipe</span>
              </button>
            </>
          )}

          {executedSteps.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setIsSaving(false);
                onClearRecipe();
              }}
              className="px-2 py-1-5 fs-xs fw-medium text-ctp-subtext0 cf-hover-red text-nowrap flex-shrink-0"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Inline Save as Recipe form */}
      {isSaving && executedSteps.length > 0 && (
        <form
          onSubmit={handleConfirmSave}
          className="mb-12px d-flex flex-column gap-2-5 rounded-3 border border-ctp-blue-30 bg-ctp-blue-10 p-12px flex-sm-row align-items-sm-end"
        >
          <label className="d-flex flex-grow-1 flex-column gap-1 fs-xs">
            <span className="fw-medium text-ctp-subtext1">Recipe name</span>
            <input
              type="text"
              required
              autoFocus
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              placeholder="e.g., Shift + Base64 Payload"
              className="rounded-2 bg-ctp-base px-2-5 py-1-5 fs-xs cf-field"
            />
          </label>
          <label className="d-flex flex-grow-1 flex-column gap-1 fs-xs">
            <span className="fw-medium text-ctp-subtext1">Description (optional)</span>
            <input
              type="text"
              value={recipeDesc}
              onChange={(e) => setRecipeDesc(e.target.value)}
              placeholder="What does this chain demonstrate?"
              className="rounded-2 bg-ctp-base px-2-5 py-1-5 fs-xs cf-field"
            />
          </label>
          <div className="d-flex align-items-center gap-1-5 flex-shrink-0">
            <button
              type="submit"
              className="rounded-2 cf-btn-primary px-12px py-1-5 fs-xs fw-semibold text-nowrap"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsSaving(false)}
              className="rounded-2 border border-ctp-surface0 bg-ctp-base px-12px py-1-5 fs-xs fw-medium text-ctp-subtext1 cf-hover-mantle text-nowrap"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {executedSteps.length === 0 ? (
        <div className="d-flex flex-column align-items-center justify-content-center rounded-3 border border-dashed border-ctp-surface0 bg-ctp-mantle-60 px-3 py-4 text-center">
          <p className="py-2 fs-xs text-ctp-subtext0">
            Your recipe is empty. Drag an operation or recipe from the sidebar, or click + to start.
          </p>
        </div>
      ) : (
        <div className="d-flex flex-wrap align-items-stretch gap-12px">
          {executedSteps.map((item, idx) => {
            const isSelected = idx === activeStepIndex;
            const isCardDragOver = dragOverIdx === idx;
            const {step, effectiveParams, isInverted, algorithm, trace, input, output} = item;

            return (
              <div key={`${step.instanceId}-${idx}`} className="d-flex align-items-center gap-12px">
                <div
                  draggable={!isDecryptMode}
                  onDragStart={(e) => {
                    if (isDecryptMode) return;
                    e.stopPropagation();
                    e.dataTransfer.setData(DRAG_STEP_MIME, String(idx));
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onDragOver={(e) => {
                    const types = e.dataTransfer.types;
                    if (types.includes(DRAG_STEP_MIME) || types.includes(DRAG_OP_MIME) || types.includes(DRAG_RECIPE_MIME)) {
                      e.preventDefault();
                      e.stopPropagation();
                      setDragOverIdx(idx);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverIdx === idx) setDragOverIdx(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsContainerDragOver(false);
                    setDragOverIdx(null);

                    const recipeId = e.dataTransfer.getData(DRAG_RECIPE_MIME);
                    if (recipeId) {
                      onDropRecipe(recipeId, idx);
                      return;
                    }

                    const opId = e.dataTransfer.getData(DRAG_OP_MIME);
                    if (opId) {
                      onDropAlgorithm(opId, idx);
                      return;
                    }

                    const stepStr = e.dataTransfer.getData(DRAG_STEP_MIME);
                    if (stepStr !== '' && !isDecryptMode) {
                      const fromIdx = Number(stepStr);
                      if (!Number.isNaN(fromIdx)) {
                        onReorderStep(fromIdx, idx);
                      }
                    }
                  }}
                  onClick={() => onSelectStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectStep(idx);
                    }
                  }}
                  data-tour={idx === 0 ? 'step-card' : undefined}
                  className={`cf-step-card d-flex flex-column justify-content-between rounded-3 border p-12px ${
                    isCardDragOver
                      ? 'border-ctp-blue ring-ctp-blue-40 bg-ctp-blue-10'
                      : isSelected
                        ? isDecryptMode
                          ? 'border-ctp-peach bg-ctp-yellow-10'
                          : 'border-ctp-blue bg-ctp-blue-10'
                        : step.enabled
                          ? 'border-ctp-surface0 bg-ctp-base cf-hover-card-subtle'
                          : 'border-ctp-surface0 bg-ctp-mantle opacity-65'
                  }`}
                >
                  {/* Step Header */}
                  <div className="d-flex align-items-start justify-content-between gap-2">
                    <div className="min-w-0">
                      <div className="d-flex align-items-center gap-1-5">
                        {!isDecryptMode && (
                          <GripVertical className="icon-3-5 flex-shrink-0 text-ctp-overlay1" />
                        )}
                        <span className="font-monospace fs-xs fw-medium text-ctp-overlay2 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-truncate fs-sm fw-semibold text-ctp-text">
                          {algorithm.name}
                        </span>
                      </div>
                      <p className="mt-1 fs-11 text-ctp-subtext0 tabular-nums">
                        {step.enabled ? `${trace.frames.length} frames` : 'Bypassed'} ·{' '}
                        {isInverted ? 'Inverted' : algorithm.category}
                      </p>
                    </div>

                    {/* Step Actions */}
                    <div
                      data-tour={idx === 0 ? 'step-actions' : undefined}
                      className="d-flex align-items-center gap-0-5 flex-shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {!isDecryptMode && (
                        <>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => onMoveStep(idx, -1)}
                            aria-label="Move step earlier"
                            className="rounded-1 p-1 text-ctp-overlay2 cf-hover-surface0-solid disabled-fade-30"
                          >
                            <ArrowUp className="icon-3-5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === executedSteps.length - 1}
                            onClick={() => onMoveStep(idx, 1)}
                            aria-label="Move step later"
                            className="rounded-1 p-1 text-ctp-overlay2 cf-hover-surface0-solid disabled-fade-30"
                          >
                            <ArrowDown className="icon-3-5" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleStep(step.instanceId)}
                        aria-label={step.enabled ? 'Disable step' : 'Enable step'}
                        className="rounded-1 p-1 text-ctp-overlay2 cf-hover-surface0-solid"
                      >
                        {step.enabled ? <Eye className="icon-3-5" /> : <EyeOff className="icon-3-5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveStep(step.instanceId)}
                        aria-label="Remove step"
                        className="rounded-1 p-1 text-ctp-overlay2 cf-hover-red-soft"
                      >
                        <Trash2 className="icon-3-5" />
                      </button>
                    </div>
                  </div>

                  {/* Mini animated text pass-through preview */}
                  <div className="mt-2-5 d-flex align-items-center justify-content-between gap-1-5 rounded-2 border border-ctp-surface0 bg-ctp-mantle px-2-5 py-1-5 font-monospace fs-11">
                    <span className="text-truncate text-ctp-subtext0">{truncateMiddle(input, 10)}</span>
                    <ArrowRight className="icon-3 flex-shrink-0 text-ctp-blue" />
                    <span className="text-truncate fw-semibold text-ctp-text">{truncateMiddle(output, 10)}</span>
                  </div>

                  {/* Auto-generated parameter controls */}
                  {algorithm.paramSchema.length > 0 && (
                    <div
                      data-tour={idx === 0 ? 'step-params' : undefined}
                      className="mt-12px d-flex flex-column gap-2 border-top border-ctp-surface0 pt-2-5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {algorithm.paramSchema.map((field) => {
                        const value = effectiveParams[field.key];
                        if (field.type === 'number') {
                          return (
                            <label key={field.key} className="d-flex flex-column gap-1 fs-xs">
                              <div className="d-flex align-items-center justify-content-between text-ctp-subtext0">
                                <span>{field.label}</span>
                                <span className="font-monospace fw-semibold text-ctp-text tabular-nums">
                                  {value} {field.unit ?? ''}
                                </span>
                              </div>
                              <input
                                type="range"
                                min={field.min ?? -25}
                                max={field.max ?? 25}
                                step={field.step ?? 1}
                                value={Number(value ?? 0)}
                                onChange={(e) =>
                                  onUpdateParam(step.instanceId, field.key, Number(e.target.value))
                                }
                                className="cf-range"
                              />
                            </label>
                          );
                        }

                        if (field.type === 'text') {
                          return (
                            <label key={field.key} className="d-flex align-items-center justify-content-between gap-2 fs-xs">
                              <span className="text-ctp-subtext0 text-nowrap">{field.label}</span>
                              <input
                                type="text"
                                value={String(value ?? '')}
                                placeholder={field.placeholder}
                                onChange={(e) => onUpdateParam(step.instanceId, field.key, e.target.value)}
                                className="w-24 rounded-1 bg-ctp-base px-2 py-1 font-monospace fs-xs cf-field"
                              />
                            </label>
                          );
                        }

                        return (
                          <label key={field.key} className="d-flex align-items-center justify-content-between gap-2 fs-xs">
                            <span className="text-ctp-subtext0">{field.label}</span>
                            <input
                              type="checkbox"
                              disabled={isDecryptMode && field.key === 'decode'}
                              checked={Boolean(value)}
                              onChange={(e) => onUpdateParam(step.instanceId, field.key, e.target.checked)}
                              className="cf-checkbox rounded-1"
                            />
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Animated connector arrow between stages */}
                {idx < executedSteps.length - 1 && (
                  <div className="d-none flex-column align-items-center gap-1 d-sm-flex">
                    <motion.div
                      animate={{
                        x: isSelected ? [0, 4, 0] : 0,
                        opacity: isSelected ? 1 : 0.45,
                      }}
                      transition={{repeat: isSelected ? Infinity : 0, duration: 1.2}}
                      className="d-flex align-items-center text-ctp-blue"
                    >
                      <ArrowRight className="icon-4" />
                    </motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
