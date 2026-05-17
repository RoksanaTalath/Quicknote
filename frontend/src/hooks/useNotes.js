/**
 * useNotes.js
 * Encapsulates all note state and async operations.
 * Components consume this hook — never call the service directly from UI.
 */

import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { notesService } from "../services/notes.service";

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const data = await notesService.getAll();
      setNotes(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // ── Create ─────────────────────────────────────────────────────────────────
  const createNote = useCallback(async (payload) => {
    setSubmitting(true);
    try {
      const newNote = await notesService.create(payload);
      setNotes((prev) => [newNote, ...prev]);
      toast.success("Note saved.");
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  }, []);

  // ── Update ─────────────────────────────────────────────────────────────────
  const updateNote = useCallback(async (id, payload) => {
    setSubmitting(true);
    try {
      const updated = await notesService.update(id, payload);
      setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
      toast.success("Note updated.");
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  }, []);

  // ── Delete ─────────────────────────────────────────────────────────────────
  const deleteNote = useCallback(async (id) => {
    try {
      await notesService.remove(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      toast.success("Note deleted.");
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  return { notes, loading, submitting, fetchNotes, createNote, updateNote, deleteNote };
}
