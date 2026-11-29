from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_ORIGINS
from app.database import init_db
from app.mongo import init_mongo
from app.routes import auth, employees, logs, admin

app = FastAPI(
    title="ITBIS API",
    description="Insider Threat Behavioral Intelligence System — Milestone 1",
    version="1.0.0",
)

allowed_origins = list(ALLOWED_ORIGINS)
allowed_origins.extend([
    "http://localhost:3000",
    "http://127.0.0.1:3000",
])

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(allowed_origins)),
    allow_origin_regex=r"https://.*\\.vercel\\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    init_db()
    init_mongo()

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(employees.router, prefix="/employees", tags=["Employees"])
app.include_router(logs.router, prefix="/logs", tags=["Activity Logs"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])

@app.get("/")
def health_check():
    return {"status": "ITBIS backend is running"}
