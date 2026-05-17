/**
 * App.jsx — root component.
 * Composes Navbar, NoteForm, SearchBar, NoteList, Footer.
 */

import { useState, useMemo } from "react";
import { useNotes } from "./hooks/useNotes";
import { useTheme } from "./hooks/useTheme";

import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/EmptyState";
import SkeletonList from "./components/SkeletonList";
import Footer from "./components/Footer";
import { RefreshIcon } from "./components/Icons";

export default function App() {
  const { dark, toggle } = useTheme();
  const { notes, loading, submitting, fetchNotes, createNote, updateNote, deleteNote } = useNotes();
  const [query, setQuery] = useState("");

  // Client-side search filter
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);

  return (
    <div className="min-h-screen flex flex-col dark:bg-ink-950 bg-ink-50 transition-colors duration-300">
      {/* Background texture */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: dark
            ? "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(245,158,11,0.06) 0%, transparent 70%)"
            : "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(245,158,11,0.08) 0%, transparent 70%)",
        }}
      />

      <Navbar dark={dark} onThemeToggle={toggle} noteCount={notes.length} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6 relative z-10">
        {/* Page title */}
        <div className="mb-2">
          <h1 className="font-display font-bold text-2xl sm:text-3xl dark:text-ink-50 text-ink-900 leading-tight">
            Capture your thoughts
          </h1>
          <p className="text-sm dark:text-ink-400 text-ink-500 mt-1">
            Notes are saved instantly and sorted by latest.
          </p>
        </div>

        {/* Two-column layout on larger screens */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 items-start">
          {/* Left — compose panel */}
          <div className="lg:sticky lg:top-24">
            <NoteForm
              onSubmit={createNote}
              submitting={submitting}
            />
          </div>

          {/* Right — notes list */}
          <section className="space-y-4 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <SearchBar value={query} onChange={setQuery} />
              </div>
              <button
                onClick={fetchNotes}
                disabled={loading}
                className="btn-ghost shrink-0"
                aria-label="Refresh notes"
              >
                <RefreshIcon size={15} className={loading ? "animate-spin" : ""} />
              </button>
            </div>

            {/* States */}
            {loading ? (
              <SkeletonList count={3} />
            ) : filtered.length === 0 ? (
              <EmptyState isSearch={query.length > 0} />
            ) : (
              <div className="space-y-4">
                {filtered.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onUpdate={updateNote}
                    onDelete={deleteNote}
                    submitting={submitting}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
