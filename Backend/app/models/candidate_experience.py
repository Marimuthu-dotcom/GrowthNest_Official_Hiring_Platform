from datetime import datetime, timezone
from app.extensions import db


class CandidateExperience(db.Model):
    __tablename__ = "candidate_experience"

    id = db.Column(db.Integer, primary_key=True)
    candidate_profile_id = db.Column(db.Integer, db.ForeignKey("candidate_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    company_name = db.Column(db.String(160), nullable=False)
    role_title = db.Column(db.String(160), nullable=False)
    start_date = db.Column(db.Date, nullable=True)
    end_date = db.Column(db.Date, nullable=True)
    is_current = db.Column(db.Boolean, default=False, nullable=False)
    description = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
