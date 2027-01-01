from flask import Blueprint, jsonify
from sqlalchemy import text
from app.extensions import db

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def api_health():
    return jsonify({
        "success": True,
        "status": "ok",
        "service": "GrowthNest Hiring Portal API (Phase 1)",
        "message": "Flask backend is running.",
    }), 200


@health_bp.get("/health/database")
def database_health():
    try:
        db.session.execute(text("SELECT 1"))
        return jsonify({
            "success": True,
            "status": "connected",
            "message": "MySQL database connection verified.",
        }), 200
    except Exception:
        return jsonify({
            "success": False,
            "status": "unavailable",
            "error": {
                "code": "DATABASE_UNAVAILABLE",
                "message": "Unable to reach the MySQL database. Verify DB settings and service status.",
            },
        }), 503
