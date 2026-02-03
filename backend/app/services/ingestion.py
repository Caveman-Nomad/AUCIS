import random
import uuid
from typing import List, Dict

class IngestionService:
    def __init__(self):
        self.wards = ["Ward-A (Market)", "Ward-B (Residential)", "Ward-C (Industrial)", "Ward-D (Slums)"]

    async def ingest_simulated_data(self) -> List[Dict]:
        """
        Simulates autonomous data ingestion from 'Live CCTV' and 'App Complaints'.
        Returns a list of raw data signals.
        """
        signals = []
        
        # 30% chance to detect something in this cycle
        if random.random() < 0.3:
            # CCTV Simulation
            loc = random.choice(self.wards)
            detected_object = random.choice(["garbage_pile", "overflowing_bin", "construction_debris"])
            from app.core.agent_memory import agent_memory
            agent_memory.add_log("SENSE", f"CCTV_AI_CAM_01 scan at {loc}", f"Identified {detected_object}")

            signals.append({
                "id": str(uuid.uuid4()),
                "source": "CCTV_AI_CAM_01",
                "type": "IMAGE_DETECTION",
                "location": loc,
                "timestamp": "now",
                "raw_data": {
                    "object": random.choice(["garbage_pile", "overflowing_bin", "construction_debris"]),
                    "confidence": random.uniform(0.75, 0.99)
                }
            })

        # 20% chance for a citizen complaint
        if random.random() < 0.2:
            signals.append({
                "id": str(uuid.uuid4()),
                "source": "CITIZEN_APP",
                "type": "COMPLAINT",
                "location": random.choice(self.wards),
                "timestamp": "now",
                "raw_data": {
                    "text": random.choice([
                        "Garbage not picked up for 2 days",
                        "Bin overflowing in main street",
                        "Bad smell near school"
                    ]),
                    "user_urgency": "High"
                }
            })
            
        return signals
