import logging
import random
from typing import List, Dict
from app.core.agent_memory import agent_memory

logger = logging.getLogger("AUCIS-Action")

class ActionService:
    def __init__(self):
        self.teams = ["Team-Alpha (Rapid)", "Team-Beta (Heavy)", "Team-Gamma (Sanitization)"]
        self.active_jobs = [] # Simulator state

    def get_active_jobs(self) -> List[Dict]:
        return self.active_jobs

    def create_manual_job(self, job_type: str, location: str, severity: str):
        """Manually trigger a job from the UI."""
        agent_memory.add_log("PLAN", f"Manual Alert Received: {job_type}", f"Routing to {location}")
        
        job_id = f"JOB-{random.randint(1000, 9999)}"
        team = random.choice(self.teams)
        
        job = {
            "id": job_id,
            "priority": "HIGH" if severity == "high" else "MEDIUM",
            "type": job_type,
            "location": location,
            "distance": f"{random.randint(1, 6)}.5 km",
            "timeReported": "Just now",
            "status": "PENDING",
            "lat": 23.0225 + (random.random() * 0.01), 
            "lm": 72.5714 + (random.random() * 0.01)
        }
        
        # Add to state
        self.active_jobs.insert(0, job) # Newest first
        agent_memory.add_log("ACT", f"Dispatched {team}", f"Job ID: {job_id}")
        return job

    async def dispatch_tasks(self, decisions: List[Dict]):
        """
        AUTONOMOUS ACTION ENGINE.
        Converts decisions into assigned tasks without human intervention.
        """
        for decision in decisions:
            if decision["priority_score"] > 70:
                agent_memory.add_log("PLAN", "High Priority Event Verified", "Querying fleet availability...")
                assigned_team = random.choice(self.teams)
                
                logger.info(f"ACT: High Priority Event at {decision['location']}. Assigning {assigned_team}.")
                logger.info(f"     Reason: {decision['reasoning']}")
                agent_memory.add_log("ACT", f"Dispatching {assigned_team}", f"Target: {decision['location']}")
                
                # In a real system, this would write to a database or trigger a notification
                # For simulation, we just log it as an 'Active Task'
                
            else:
                logger.info(f"ACT: Logged low priority event at {decision['location']}. Scheduling for later route.")
