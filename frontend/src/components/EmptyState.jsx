/**
 * EmptyState — shown when no notes exist or search returns no results.
 */

import { NoteIcon } from "./Icons";

export default function EmptyState({ isSearch = false }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      {/* Illustration */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl dark:bg-ink-800 bg-ink-100 flex items-center justify-center border dark:border-ink-700 border-ink-200">
          <NoteIcon size={36} className="dark:text-ink-500 text-ink-400" />
        </div>
        {/* decorative dots */}
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500/50" />
        <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full dark:bg-ink-700 bg-ink-200" />
      </div>

      <h3 className="font-display font-semibold text-lg dark:text-ink-200 text-ink-700 mb-1.5">
        {isSearch ? "No matching notes" : "Your notebook is empty"}
      </h3>
      <p className="text-sm dark:text-ink-500 text-ink-400 max-w-xs leading-relaxed">
        {isSearch
          ? "Try a different search term."
          : "Write your first note using the form above. It'll appear here instantly."}
      </p>
    </div>
  );
}
