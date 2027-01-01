from app.extensions import db


class CandidateSkill(db.Model):
    __tablename__ = "candidate_skills"
    __table_args__ = (
        db.UniqueConstraint("candidate_profile_id", "skill_id", name="uq_candidate_skill"),
    )

    id = db.Column(db.Integer, primary_key=True)
    candidate_profile_id = db.Column(db.Integer, db.ForeignKey("candidate_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    skill_id = db.Column(db.Integer, db.ForeignKey("skills.id", ondelete="CASCADE"), nullable=False, index=True)
    proficiency = db.Column(db.String(40), nullable=True)
