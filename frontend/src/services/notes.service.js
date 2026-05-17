/**
 * notes.service.js
 * Centralised API calls for the /api/notes endpoints.
 */

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

// Response interceptor — unwrap the `data` envelope or throw a clean error
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.message ||
      "An unexpected error occurred.";
    return Promise.reject(new Error(message));
  }
);

export const notesService = {
  /** Fetch all notes — newest first */
  async getAll() {
    const { data } = await api.get("/api/notes");
    return data.data;
  },

  /** Create a new note */
  async create(payload) {
    const { data } = await api.post("/api/notes", payload);
    return data.data;
  },

  /** Update an existing note by id */
  async update(id, payload) {
    const { data } = await api.put(`/api/notes/${id}`, payload);
    return data.data;
  },

  /** Delete a note by id */
  async remove(id) {
    await api.delete(`/api/notes/${id}`);
  },
};
