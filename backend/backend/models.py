from pydantic import BaseModel
from typing import List

class DetectionRequest(BaseModel):
    log_data: str

class SuspiciousEntry(BaseModel):
    timestamp: str
    ip: str
    reason: str

class DetectionResponse(BaseModel):
    brute_force: List[SuspiciousEntry]
    unusual_times: List[SuspiciousEntry]
