from app.models.department import Department


def list_all_departments():
    return Department.query.order_by(Department.name.asc()).all()
