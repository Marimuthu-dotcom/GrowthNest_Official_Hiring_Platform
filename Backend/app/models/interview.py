from datetime import datetime, timezone
from app.extensions import db


class Interview(db.Model):
    __tablename__ = "interviews"

    id = db.Column(db.Integer, primary_key=True)
    application_id = db.Column(db.Integer, db.ForeignKey("applications.id", ondelete="CASCADE"), nullable=False, index=True)
    interviewer_name = db.Column(db.String(140), nullable=False)
    scheduled_at = db.Column(db.DateTime, nullable=False)
    mode = db.Column(db.String(50), nullable=False, default="Video Call")
    meeting_link = db.Column(db.String(255), nullable=True)
    status = db.Column(db.String(40), nullable=False, default="Scheduled")
    feedback_notes = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
