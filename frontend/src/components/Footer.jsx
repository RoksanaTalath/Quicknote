/**
 * Footer — minimal branded footer.
 */

export default function Footer() {
  return (
    <footer className="mt-auto py-8 border-t dark:border-ink-800 border-ink-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs dark:text-ink-600 text-ink-400 font-mono">
        <span>QuickNote · full-stack portfolio project</span>
        <span>React + Flask + SQLite</span>
      </div>
    </footer>
  );
}
