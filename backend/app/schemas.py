from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List


# ---------- Auth ----------

class SignupRequest(BaseModel):
    name: str = Field(min_length=1)
    email: EmailStr
    password: str = Field(min_length=4)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---------- Destinations ----------

class DestinationOut(BaseModel):
    id: int
    name: str
    area: str
    latitude: float
    longitude: float

    class Config:
        from_attributes = True


class DestinationsResponse(BaseModel):
    recent: List[str]
    popular: List[DestinationOut]


# ---------- Routes ----------

class RouteOut(BaseModel):
    id: int
    origin_name: str
    origin_detail: Optional[str]
    destination_name: str
    destination_detail: Optional[str]
    eta_minutes: int
    traffic_countdown_minutes: int
    label: Optional[str]
    status: str

    class Config:
        from_attributes = True


class RouteRequest(BaseModel):
    destination_name: str
    alternative_index: int = 0


# ---------- Home ----------

class TrafficAlertOut(BaseModel):
    id: int
    title: str
    icon: str
    detail: str
    delay_text: str

    class Config:
        from_attributes = True


class HomeResponse(BaseModel):
    nearest_area: str
    suggested_route: Optional[RouteOut]
    alerts: List[TrafficAlertOut]


# ---------- Notifications ----------

class NotificationOut(BaseModel):
    id: int
    icon: str
    title: str
    detail: str
    is_read: bool
    created_at: Optional[str]

    class Config:
        from_attributes = True
