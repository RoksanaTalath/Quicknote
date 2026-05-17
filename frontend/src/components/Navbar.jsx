/**
 * Navbar — top app bar with branding and theme toggle.
 */

import { SunIcon, MoonIcon } from "./Icons";

export default function Navbar({ dark, onThemeToggle, noteCount }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink-700/40 dark:bg-ink-950/80 bg-ink-50/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center shadow-md shadow-amber-500/20">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 2h7.5L13 4.5V14H3V2z"
                stroke="#0c0a08"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M10 2v3h3" stroke="#0c0a08" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M5.5 7.5h5M5.5 10h3.5" stroke="#0c0a08" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-display font-700 text-lg dark:text-ink-50 text-ink-900 tracking-tight">
            QuickNote
          </span>
          {noteCount > 0 && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
              {noteCount} {noteCount === 1 ? "note" : "notes"}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onThemeToggle}
            className="btn-ghost"
            aria-label="Toggle theme"
          >
            {dark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
