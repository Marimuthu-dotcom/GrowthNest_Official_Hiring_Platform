from datetime import datetime, timezone
from app.extensions import db


class SavedJob(db.Model):
    __tablename__ = "saved_jobs"
    __table_args__ = (
        db.UniqueConstraint("user_id", "job_id", name="uq_saved_user_job"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = db.Column(db.Integer, db.ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False, index=True)
    saved_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
