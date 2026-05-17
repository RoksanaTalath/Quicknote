"""
Notes REST API — all CRUD endpoints.

GET    /api/notes          → list all notes (newest first)
POST   /api/notes          → create a note
PUT    /api/notes/<id>     → update a note
DELETE /api/notes/<id>     → delete a note
"""

from flask import Blueprint, request, jsonify
from config.database import db
from models.note import Note

notes_bp = Blueprint("notes", __name__)


def success(data=None, message="", status=200):
    return jsonify({"success": True, "message": message, "data": data}), status


def error(message="An error occurred", status=400):
    return jsonify({"success": False, "message": message, "data": None}), status


# ── GET /api/notes ──────────────────────────────────────────────────────────
@notes_bp.route("/notes", methods=["GET"])
def get_notes():
    """Return all notes sorted by created_at descending."""
    notes = Note.query.order_by(Note.created_at.desc()).all()
    return success([n.to_dict() for n in notes])


# ── POST /api/notes ─────────────────────────────────────────────────────────
@notes_bp.route("/notes", methods=["POST"])
def create_note():
    """Create and persist a new note."""
    body = request.get_json(silent=True) or {}

    title = (body.get("title") or "").strip()
    content = (body.get("content") or "").strip()

    if not title:
        return error("Title is required.", 422)
    if not content:
        return error("Content is required.", 422)
    if len(title) > 200:
        return error("Title must be 200 characters or fewer.", 422)

    note = Note(title=title, content=content)
    db.session.add(note)
    db.session.commit()

    return success(note.to_dict(), "Note created successfully.", 201)


# ── PUT /api/notes/<id> ──────────────────────────────────────────────────────
@notes_bp.route("/notes/<int:note_id>", methods=["PUT"])
def update_note(note_id):
    """Update title and/or content of an existing note."""
    note = db.session.get(Note, note_id)
    if not note:
        return error("Note not found.", 404)

    body = request.get_json(silent=True) or {}
    title = (body.get("title") or "").strip()
    content = (body.get("content") or "").strip()

    if not title:
        return error("Title is required.", 422)
    if not content:
        return error("Content is required.", 422)
    if len(title) > 200:
        return error("Title must be 200 characters or fewer.", 422)

    note.title = title
    note.content = content
    db.session.commit()

    return success(note.to_dict(), "Note updated successfully.")


# ── DELETE /api/notes/<id> ───────────────────────────────────────────────────
@notes_bp.route("/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    """Permanently delete a note."""
    note = db.session.get(Note, note_id)
    if not note:
        return error("Note not found.", 404)

    db.session.delete(note)
    db.session.commit()

    return success(None, "Note deleted successfully.")
