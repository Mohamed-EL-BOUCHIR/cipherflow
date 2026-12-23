import {Compass, Pause, Play} from 'lucide-react';
import {ThemeToggle} from './ThemeToggle';

interface TopBarProps {
  isPlaying: boolean;
  canPlay: boolean;
  onTogglePlay: () => void;
  /** Opens the interactive guide topic list. */
  onOpenGuide: () => void;
}

export function TopBar({isPlaying, canPlay, onTogglePlay, onOpenGuide}: TopBarProps) {
  return (
    <header className="position-sticky top-0 cf-topbar d-flex align-items-center justify-content-between gap-3 border-bottom border-ctp-surface0 px-4">
      {/* Brand wordmark -> back to the landing page (index.html) */}
      <a
        href="./"
        className="font-display fs-lg fw-bold tracking-tight text-ctp-text text-nowrap flex-shrink-0 cf-focus"
      >
        CipherFlow
      </a>

      {/* Theme switch + global play control */}
      <div className="d-flex align-items-center gap-2 flex-shrink-0">
        <button
          type="button"
          onClick={onOpenGuide}
          title="Open the interactive guide"
          aria-label="Open the interactive guide"
          className="d-inline-flex align-items-center gap-2 rounded-3 border border-ctp-surface1 bg-ctp-base px-2-5 py-2 fs-xs fw-semibold text-ctp-subtext1 cf-hover-outline-blue text-nowrap flex-shrink-0 cf-focus"
        >
          <Compass className="icon-3-5" />
          <span className="d-none d-sm-inline">Guide</span>
        </button>
        <ThemeToggle />
        <button
          type="button"
          data-tour="play"
          disabled={!canPlay}
          onClick={onTogglePlay}
          className="d-inline-flex align-items-center gap-2 rounded-3 cf-btn-primary px-3 py-2 fs-xs fw-semibold text-nowrap flex-shrink-0 cf-focus"
        >
          {isPlaying ? <Pause className="icon-3-5" /> : <Play className="icon-3-5" />}
          <span>{isPlaying ? 'Pause' : 'Start Recipe'}</span>
        </button>
      </div>
    </header>
  );
}
