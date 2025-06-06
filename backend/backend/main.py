from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from parser import parse_logs
from detector import detect_brute_force, detect_unusual_times
from models import DetectionRequest, DetectionResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/detect", response_model=DetectionResponse)
def detect_suspicious_logins(request: DetectionRequest):
    log_entries = parse_logs(request.log_data)
    brute_force = detect_brute_force(log_entries)
    unusual = detect_unusual_times(log_entries)
    return DetectionResponse(
        brute_force=brute_force,
        unusual_times=unusual
    )
