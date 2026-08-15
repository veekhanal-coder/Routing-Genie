from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import auth_router, destinations_router, routes_router, notifications_router

app = FastAPI(
    title="Routing Genie API",
    description="Backend for the Routing Genie Bangkok traffic-routing app.",
    version="1.0.0",
)

# Wide-open CORS for the demo — tighten to your real frontend origin(s)
# before deploying anywhere that matters.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/health", tags=["health"])
def health():
    return {"status": "ok"}


app.include_router(auth_router.router)
app.include_router(destinations_router.router)
app.include_router(routes_router.router)
app.include_router(notifications_router.router)
