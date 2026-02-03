import logging

logger = logging.getLogger("AUCIS-Learning")

class LearningService:
    def __init__(self):
        self.weights = {"garbage_pile": 1.0, "overflowing_bin": 1.0}

    async def update_simulated_model(self, decisions):
        """
        LEARNING LOOP.
        Simulate updating prioritization weights based on what was acted upon.
        """
        if not decisions:
            return

        # Simple reinforcement: If we acted on many "garbage_pile", increase its weight slightly
        # because it implies high occurrence/risk.
        count_garbage = sum(1 for d in decisions if "garbage_pile" in d.get("reasoning", ""))
        
        if count_garbage > 0:
            self.weights["garbage_pile"] += 0.01
            logger.info(f"LEARNING: Adjusted model weights based on {count_garbage} interventions.")
            logger.info(f"          New Garbage Pile Weight: {self.weights['garbage_pile']:.3f}")
