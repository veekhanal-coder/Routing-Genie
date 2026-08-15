from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text
from sqlalchemy.orm import relationship

from .database import Base, now_str


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False, unique=True)
    password_hash = Column(String, nullable=False)
    created_at = Column(String, default=now_str)

    searches = relationship("Search", back_populates="user", cascade="all, delete")
    routes = relationship("Route", back_populates="user", cascade="all, delete")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete")


class Destination(Base):
    __tablename__ = "destinations"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    area = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    is_popular = Column(Integer, default=0)


class Search(Base):
    __tablename__ = "searches"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    destination_id = Column(Integer, ForeignKey("destinations.id", ondelete="SET NULL"))
    query_text = Column(String, nullable=False)
    searched_at = Column(String, default=now_str)

    user = relationship("User", back_populates="searches")


class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    origin_name = Column(String, nullable=False)
    origin_detail = Column(String)
    destination_name = Column(String, nullable=False)
    destination_detail = Column(String)
    eta_minutes = Column(Integer, nullable=False)
    traffic_countdown_minutes = Column(Integer, nullable=False)
    label = Column(String)
    status = Column(String, default="suggested")
    created_at = Column(String, default=now_str)

    user = relationship("User", back_populates="routes")


class TrafficAlert(Base):
    __tablename__ = "traffic_alerts"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    icon = Column(String, default="warning")
    detail = Column(Text, nullable=False)
    delay_text = Column(String, nullable=False)
    area = Column(String)
    created_at = Column(String, default=now_str)


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    icon = Column(String, default="warning")
    title = Column(String, nullable=False)
    detail = Column(Text, nullable=False)
    is_read = Column(Integer, default=0)
    created_at = Column(String, default=now_str)

    user = relationship("User", back_populates="notifications")
