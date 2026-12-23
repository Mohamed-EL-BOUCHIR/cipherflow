import {useEffect, useRef} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Bookmark, Compass, Film, Sparkles, Undo2, Workflow, X} from 'lucide-react';
import type {ComponentType} from 'react';
import {TOURS, type TourIconKey} from './tours';

const ICONS: Record<TourIconKey, ComponentType<{className?: string}>> = {
  sparkles: Sparkles,
  workflow: Workflow,
  film: Film,
  bookmark: Bookmark,
  undo: Undo2,
  compass: Compass,
};

interface TourMenuProps {
  open: boolean;
  onClose: () => void;
  onSelect: (tourId: string) => void;
  /** Small hint under the list (e.g. "This opens the Workbench"). */
  footnote?: string;
}

/** "What do you want to do?" — the list of topics the person can choose from. */
export function TourMenu({open, onClose, onSelect, footnote}: TourMenuProps) {
  const firstRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    firstRef.current?.focus({preventScroll: true});
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previous?.focus?.({preventScroll: true});
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100 z-80 d-flex align-items-center justify-content-center bg-backdrop-dim p-3 backdrop-blur-2px"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.15}}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-menu-title"
            initial={{opacity: 0, y: 12, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.98}}
            transition={{duration: 0.18}}
            className="d-flex cf-modal-max-h w-100 max-w-xl flex-column overflow-hidden rounded-2xl border border-ctp-surface1 bg-ctp-base shadow-lg"
          >
            <div className="d-flex align-items-start justify-content-between gap-3 border-bottom border-ctp-surface0 px-20px py-3">
              <div>
                <span className="font-monospace fs-2xs fw-semibold text-uppercase tracking-kicker text-ctp-blue">
                  Interactive guide
                </span>
                <h2 id="tour-menu-title" className="mt-1 font-display fs-lg fw-semibold text-ctp-text">
                  What do you want to do?
                </h2>
                <p className="mt-1 fs-xs text-ctp-subtext0">
                  Pick a topic and we’ll show you, directly on the Workbench, where to click.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close interactive guide menu"
                className="d-inline-flex btn-square-8 flex-shrink-0 align-items-center justify-content-center rounded-2 text-ctp-subtext0 cf-hover-surface0"
              >
                <X className="icon-4" />
              </button>
            </div>

            <ul className="flex-grow-1 d-flex flex-column gap-2 overflow-y-auto p-3">
              {TOURS.map((tour, index) => {
                const Icon = ICONS[tour.icon];
                return (
                  <li key={tour.id}>
                    <button
                      ref={index === 0 ? firstRef : undefined}
                      type="button"
                      onClick={() => onSelect(tour.id)}
                      className="cf-tour-item d-flex w-100 align-items-center gap-3-5 rounded-xl p-3-5 text-start cf-focus"
                    >
                      <span className="d-inline-flex btn-square-10 flex-shrink-0 align-items-center justify-content-center rounded-3 bg-ctp-blue-10 text-ctp-blue">
                        <Icon className="icon-5" />
                      </span>
                      <span className="min-w-0 flex-grow-1">
                        <span className="d-block fs-sm fw-semibold text-ctp-text">I want to {tour.goal.charAt(0).toLowerCase() + tour.goal.slice(1)}</span>
                        <span className="mt-1 d-block fs-xs text-ctp-subtext0">{tour.description}</span>
                        <span className="mt-1 pt-1 d-block font-monospace fs-2xs text-uppercase tracking-wider text-ctp-overlay1">
                          {tour.steps.length} steps · ~{tour.minutes} min
                        </span>
                      </span>
                      <ArrowRight className="cf-tour-arrow icon-4 flex-shrink-0 text-ctp-overlay1" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {footnote && (
              <p className="border-top border-ctp-surface0 bg-ctp-mantle-60 px-20px py-2-5 fs-11 text-ctp-subtext0">
                {footnote}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
