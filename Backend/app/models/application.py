from datetime import datetime, timezone
from app.extensions import db


class Application(db.Model):
    __tablename__ = "applications"
    __table_args__ = (
        db.UniqueConstraint("job_id", "candidate_user_id", name="uq_application_job_candidate"),
    )

    id = db.Column(db.Integer, primary_key=True)
    reference_code = db.Column(db.String(40), nullable=False, unique=True)
    job_id = db.Column(db.Integer, db.ForeignKey("jobs.id"), nullable=False, index=True)
    candidate_user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    resume_id = db.Column(db.Integer, db.ForeignKey("resumes.id"), nullable=True)
    current_status = db.Column(db.String(50), nullable=False, default="Application Submitted", index=True)
    cover_note = db.Column(db.Text, nullable=True)
    applied_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
