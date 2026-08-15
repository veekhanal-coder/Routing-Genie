import random

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(tags=["routes"])

# Alternative route "profiles" layered on top of whatever destination the
# user searched for — this stands in for a real routing engine (e.g. a
# call out to Google Directions / OSRM) while keeping the demo self
# contained and network-free.
ROUTE_PROFILES = [
    {"label": "Fastest", "eta_minutes": 15, "traffic_countdown_minutes": 5},
    {"label": "Fewer turns", "eta_minutes": 19, "traffic_countdown_minutes": 2},
    {"label": "Avoids tolls", "eta_minutes": 22, "traffic_countdown_minutes": 8},
]


@router.get("/home", response_model=schemas.HomeResponse)
def home(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    alerts = db.query(models.TrafficAlert).all()

    latest_route = (
        db.query(models.Route)
        .filter(models.Route.user_id == current_user.id)
        .order_by(models.Route.created_at.desc())
        .first()
    )
    if latest_route is None:
        latest_route = models.Route(
            user_id=current_user.id,
            origin_name="Trendy office building",
            origin_detail="sukumvit 13",
            destination_name="Central World",
            destination_detail="Rama 1 Road, Pathum Wan",
            eta_minutes=15,
            traffic_countdown_minutes=5,
            label="Fastest",
            status="suggested",
        )
        db.add(latest_route)
        db.commit()
        db.refresh(latest_route)

    return schemas.HomeResponse(
        nearest_area="Soi Sukumvit 13",
        suggested_route=latest_route,
        alerts=alerts,
    )


@router.post("/routes", response_model=schemas.RouteOut)
def create_route(
    payload: schemas.RouteRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    profile = ROUTE_PROFILES[payload.alternative_index % len(ROUTE_PROFILES)]
    route = models.Route(
        user_id=current_user.id,
        origin_name="Trendy office building",
        origin_detail="sukumvit 13",
        destination_name=payload.destination_name,
        destination_detail=random.choice(
            ["Watthana", "Pathum Wan", "Chatuchak", "Khlong Toei"]
        ),
        eta_minutes=profile["eta_minutes"],
        traffic_countdown_minutes=profile["traffic_countdown_minutes"],
        label=profile["label"],
        status="suggested",
    )
    db.add(route)
    db.commit()
    db.refresh(route)
    return route


@router.post("/routes/{route_id}/skip", response_model=schemas.RouteOut)
def skip_route(
    route_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    route = (
        db.query(models.Route)
        .filter(models.Route.id == route_id, models.Route.user_id == current_user.id)
        .first()
    )
    if not route:
        raise HTTPException(status_code=404, detail="Route not found.")
    route.status = "skipped"
    db.commit()
    db.refresh(route)
    return route
