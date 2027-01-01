from flask import Blueprint, jsonify, request
from app.services.job_service import get_published_jobs, get_published_job_by_id

job_bp = Blueprint("jobs", __name__)


@job_bp.get("/jobs")
def list_jobs():
    try:
        page = max(int(request.args.get("page", 1)), 1)
        per_page = min(max(int(request.args.get("per_page", 20)), 1), 100)
        department = request.args.get("department")
        experience_level = request.args.get("experience_level")
        work_mode = request.args.get("work_mode")
        search = request.args.get("q")
    except ValueError:
        return jsonify({
            "success": False,
            "error": {"code": "INVALID_QUERY", "message": "Pagination parameters must be integers."},
        }), 400

    try:
        items, total = get_published_jobs(
            page=page,
            per_page=per_page,
            department=department,
            experience_level=experience_level,
            work_mode=work_mode,
            search=search,
        )
        return jsonify({
            "success": True,
            "data": items,
            "meta": {
                "page": page,
                "per_page": per_page,
                "total": total,
            },
        }), 200
    except Exception:
        return jsonify({
            "success": False,
            "error": {
                "code": "DATABASE_ERROR",
                "message": "Failed to retrieve published jobs from the database.",
            },
        }), 503


@job_bp.get("/jobs/<int:job_id>")
def job_detail(job_id):
    try:
        job = get_published_job_by_id(job_id)
        if not job:
            return jsonify({
                "success": False,
                "error": {"code": "JOB_NOT_FOUND", "message": "Published job listing was not found."},
            }), 404
        return jsonify({"success": True, "data": job}), 200
    except Exception:
        return jsonify({
            "success": False,
            "error": {
                "code": "DATABASE_ERROR",
                "message": "Failed to retrieve job details from the database.",
            },
        }), 503
