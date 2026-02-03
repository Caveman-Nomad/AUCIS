from datetime import datetime
from typing import List, Dict
import collections

class AgentMemory:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(AgentMemory, cls).__new__(cls)
            cls._instance.logs = collections.deque(maxlen=50) # Keep last 50 logs
        return cls._instance

    def add_log(self, stage: str, message: str, details: str = ""):
        """
        Add a log entry to the agent's short-term memory.
        Stage: SENSE, REASON, PLAN, ACT
        """
        entry = {
            "timestamp": datetime.now().strftime("%H:%M:%S"),
            "stage": stage,
            "message": message,
            "details": details
        }
        self.logs.appendleft(entry) # Newest first

    def get_logs(self) -> List[Dict]:
        return list(self.logs)

# Global accessor
agent_memory = AgentMemory()
