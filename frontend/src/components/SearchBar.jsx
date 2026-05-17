/**
 * SearchBar — filters notes by title or content in real-time.
 */

import { SearchIcon, XIcon } from "./Icons";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <SearchIcon
        size={15}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 dark:text-ink-500 text-ink-400 pointer-events-none"
      />
      <input
        type="text"
        className="input-field pl-9 pr-9 py-2.5 text-sm"
        placeholder="Search notes…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 dark:text-ink-500 text-ink-400 hover:text-ink-200 transition-colors"
          aria-label="Clear search"
        >
          <XIcon size={14} />
        </button>
      )}
    </div>
  );
}
