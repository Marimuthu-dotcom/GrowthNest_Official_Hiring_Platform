from flask import Blueprint, jsonify
from app.services.department_service import get_public_departments

department_bp = Blueprint("departments", __name__)


@department_bp.get("/departments")
def list_departments():
    try:
        departments = get_public_departments()
        return jsonify({
            "success": True,
            "data": departments,
            "meta": {"total": len(departments)},
        }), 200
    except Exception:
        return jsonify({
            "success": False,
            "error": {
                "code": "DATABASE_ERROR",
                "message": "Failed to retrieve departments from the database.",
            },
        }), 503
