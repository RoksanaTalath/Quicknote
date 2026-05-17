/**
 * NoteCard — displays a single note with edit / delete actions.
 */

import { useState } from "react";
import { PencilIcon, TrashIcon } from "./Icons";
import { timeAgo, fullDate } from "../utils/date";
import NoteForm from "./NoteForm";

export default function NoteCard({ note, onUpdate, onDelete, submitting }) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleUpdate = async (payload) => {
    const ok = await onUpdate(note.id, payload);
    if (ok) setEditing(false);
    return ok;
  };

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    await onDelete(note.id);
  };

  if (editing) {
    return (
      <NoteForm
        initialValues={note}
        onSubmit={handleUpdate}
        onCancel={() => setEditing(false)}
        submitting={submitting}
      />
    );
  }

  return (
    <article className="glass-card p-5 group hover:border-ink-600/60 transition-all duration-200 animate-slide-up">
      {/* Title row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display font-semibold text-base dark:text-ink-100 text-ink-800 leading-snug line-clamp-2 flex-1">
          {note.title}
        </h3>

        {/* Action buttons — visible on hover (always on mobile) */}
        <div className="flex items-center gap-1 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={() => setEditing(true)}
            className="btn-ghost py-1.5 px-2"
            aria-label="Edit note"
          >
            <PencilIcon size={14} />
          </button>

          {confirmDelete ? (
            <div className="flex items-center gap-1">
              <button
                onClick={handleDelete}
                className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium text-white bg-red-600 hover:bg-red-500 transition-colors"
              >
                Confirm
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="btn-ghost py-1.5 px-2 text-xs"
              >
                No
              </button>
            </div>
          ) : (
            <button
              onClick={handleDelete}
              className="btn-danger py-1.5 px-2"
              aria-label="Delete note"
            >
              <TrashIcon size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="dark:text-ink-300 text-ink-600 text-sm leading-relaxed line-clamp-4 whitespace-pre-wrap">
        {note.content}
      </p>

      {/* Footer meta */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <time
          className="text-xs font-mono dark:text-ink-500 text-ink-400"
          title={fullDate(note.created_at)}
        >
          {timeAgo(note.created_at)}
        </time>
        {note.updated_at !== note.created_at && (
          <span className="text-xs dark:text-ink-600 text-ink-400 italic">edited</span>
        )}
      </div>
    </article>
  );
}
