"""
QuickNote - Flask REST API
Entry point for the backend server.
"""

from flask import Flask
from flask_cors import CORS
from config.settings import Config
from config.database import db
from routes.notes import notes_bp


def create_app(config=Config):
    app = Flask(__name__)
    app.config.from_object(config)

    # Initialize extensions
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    db.init_app(app)

    # Register blueprints
    app.register_blueprint(notes_bp, url_prefix="/api")

    # Create tables on startup
    with app.app_context():
        db.create_all()

    @app.route("/")
    def health():
        return {"status": "ok", "message": "QuickNote API is running"}, 200

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(
        host=Config.HOST,
        port=Config.PORT,
        debug=Config.DEBUG
    )
