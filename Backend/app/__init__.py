from flask import Flask, jsonify
from config import Config
from app.extensions import db, cors
from app.routes.health_routes import health_bp
from app.routes.department_routes import department_bp
from app.routes.job_routes import job_bp


def create_app(config_class=Config):
    """Flask application factory for GrowthNest Careers (Phase 1)."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    db.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": [app.config["FRONTEND_ORIGIN"]]}},
        supports_credentials=False,
    )

    # Register Phase 1 read-only blueprints
    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(department_bp, url_prefix="/api")
    app.register_blueprint(job_bp, url_prefix="/api")

    @app.errorhandler(404)
    def handle_not_found(_error):
        return jsonify({"success": False, "error": {"code": "NOT_FOUND", "message": "Requested resource was not found."}}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(_error):
        return jsonify({"success": False, "error": {"code": "METHOD_NOT_ALLOWED", "message": "HTTP method not permitted in Phase 1."}}), 405

    @app.errorhandler(500)
    def handle_server_error(_error):
        return jsonify({"success": False, "error": {"code": "SERVER_ERROR", "message": "An unexpected internal error occurred."}}), 500

    return app
