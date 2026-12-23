import {Moon, Sun} from 'lucide-react';
import {useState} from 'react';
import {getTheme, toggleTheme, type Theme} from '../theme';

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>(() => getTheme());
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setThemeState(toggleTheme())}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode (Latte)' : 'Dark mode (Mocha)'}
      className="d-inline-flex btn-square-9 flex-shrink-0 align-items-center justify-content-center rounded-3 border border-ctp-surface0 text-ctp-subtext0 cf-hover-surface0 cf-focus"
    >
      {isDark ? <Sun className="icon-4" /> : <Moon className="icon-4" />}
    </button>
  );
}
