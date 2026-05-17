/**
 * NoteForm — shared form for both creating and editing notes.
 * Controlled inputs with validation and character counter.
 */

import { useState, useEffect } from "react";
import { CheckIcon, XIcon } from "./Icons";

const TITLE_MAX = 200;
const CONTENT_MAX = 2000;

const INITIAL = { title: "", content: "" };

export default function NoteForm({ onSubmit, onCancel, initialValues = null, submitting }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(initialValues);

  useEffect(() => {
    if (initialValues) {
      setForm({ title: initialValues.title, content: initialValues.content });
    } else {
      setForm(INITIAL);
    }
    setErrors({});
  }, [initialValues]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    else if (form.title.length > TITLE_MAX) e.title = `Max ${TITLE_MAX} characters.`;
    if (!form.content.trim()) e.content = "Content is required.";
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const ok = await onSubmit({ title: form.title.trim(), content: form.content.trim() });
    if (ok && !isEdit) setForm(INITIAL);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="glass-card p-5 sm:p-6 space-y-4 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-base dark:text-ink-100 text-ink-800">
            {isEdit ? "Edit note" : "New note"}
          </h2>
          {isEdit && (
            <button type="button" onClick={onCancel} className="btn-ghost text-xs">
              <XIcon size={14} /> Cancel
            </button>
          )}
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium dark:text-ink-400 text-ink-500 uppercase tracking-wider">
              Title
            </label>
            <span
              className={`text-xs font-mono ${
                form.title.length > TITLE_MAX - 20
                  ? "text-red-400"
                  : "dark:text-ink-500 text-ink-400"
              }`}
            >
              {form.title.length}/{TITLE_MAX}
            </span>
          </div>
          <input
            type="text"
            className={`input-field ${errors.title ? "border-red-500/60 focus:ring-red-500/30" : ""}`}
            placeholder="Give your note a title…"
            value={form.title}
            onChange={handleChange("title")}
            maxLength={TITLE_MAX}
            autoFocus={isEdit}
          />
          {errors.title && (
            <p className="text-xs text-red-400">{errors.title}</p>
          )}
        </div>

        {/* Content */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium dark:text-ink-400 text-ink-500 uppercase tracking-wider">
              Content
            </label>
            <span
              className={`text-xs font-mono ${
                form.content.length > CONTENT_MAX - 100
                  ? "text-red-400"
                  : "dark:text-ink-500 text-ink-400"
              }`}
            >
              {form.content.length}/{CONTENT_MAX}
            </span>
          </div>
          <textarea
            className={`textarea-field min-h-[120px] ${
              errors.content ? "border-red-500/60 focus:ring-red-500/30" : ""
            }`}
            placeholder="Write your note here…"
            value={form.content}
            onChange={handleChange("content")}
            maxLength={CONTENT_MAX}
            rows={5}
          />
          {errors.content && (
            <p className="text-xs text-red-400">{errors.content}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-1">
          {!isEdit && (
            <button
              type="button"
              onClick={() => { setForm(INITIAL); setErrors({}); }}
              className="btn-ghost"
            >
              Clear
            </button>
          )}
          <button type="submit" className="btn-primary" disabled={submitting}>
            <CheckIcon size={14} />
            {submitting ? "Saving…" : isEdit ? "Save changes" : "Save note"}
          </button>
        </div>
      </div>
    </form>
  );
}
