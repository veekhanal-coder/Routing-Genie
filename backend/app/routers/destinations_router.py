from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/destinations", tags=["destinations"])


@router.get("", response_model=schemas.DestinationsResponse)
def list_destinations(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    popular = (
        db.query(models.Destination)
        .filter(models.Destination.is_popular == 1)
        .all()
    )
    recent_rows = (
        db.query(models.Search.query_text)
        .filter(models.Search.user_id == current_user.id)
        .order_by(models.Search.searched_at.desc())
        .limit(3)
        .all()
    )
    recent = [r[0] for r in recent_rows]
    return schemas.DestinationsResponse(recent=recent, popular=popular)


@router.get("/search", response_model=list[schemas.DestinationOut])
def search_destinations(
    q: str = Query(default=""),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    query = db.query(models.Destination)
    if q.strip():
        like = f"%{q.strip()}%"
        query = query.filter(
            or_(models.Destination.name.ilike(like), models.Destination.area.ilike(like))
        )
        # Log the search so it shows up in "Recent searches" next time.
        db.add(models.Search(user_id=current_user.id, query_text=q.strip()))
        db.commit()
    return query.all()
