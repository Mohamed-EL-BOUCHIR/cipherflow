import {ThemeToggle} from './ThemeToggle';

/**
 * Minimal header for standalone pages (Guide): brand wordmark + theme switch.
 */
export function SiteHeader() {
  return (
    <header className="position-sticky top-0 cf-topbar d-flex align-items-center justify-content-between gap-3 border-bottom border-ctp-surface0 px-4">
      <a
        href="./"
        className="font-display fs-lg fw-bold tracking-tight text-ctp-text text-nowrap flex-shrink-0 cf-focus"
      >
        CipherFlow
      </a>

      <ThemeToggle />
    </header>
  );
}
