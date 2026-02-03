import random
from typing import List, Dict
from app.core.agent_memory import agent_memory

class IntelligenceService:
    async def process_signals(self, signals: List[Dict]) -> List[Dict]:
        """
        AI DECISION LAYER.
        Takes raw signals, applies Computer Vision / NLP reasoning (simulated),
        and returns 'Actionable Decisions'.
        """
        decisions = []
        for signal in signals:
            decision = {
                "signal_id": signal["id"],
                "location": signal["location"],
                "source": signal["source"],
                "priority_score": 0,
                "reasoning": "",
                "status": "DECIDED"
            }

            # 1. Computer Vision Signal Processing
            if signal["type"] == "IMAGE_DETECTION":
                obj = signal["raw_data"]["object"]
                try:
                    conf = float(signal["raw_data"]["confidence"])
                except (ValueError, TypeError):
                    conf = 0.5  # default or handle error

                
                if obj == "garbage_pile":
                    decision["priority_score"] = 90 * conf
                    decision["reasoning"] = f"CV detected large garbage pile (Confidence: {conf:.2f}). High health risk."
                elif obj == "overflowing_bin":
                    decision["priority_score"] = 75 * conf
                    decision["reasoning"] = "Bin capacity exceeded. Potential spillover."
                else:
                    decision["priority_score"] = 50 * conf
                    decision["reasoning"] = "Debris detected, non-urgent."

            # 2. NLP Complaint Processing
            elif signal["type"] == "COMPLAINT":
                text = signal["raw_data"]["text"]
                # Simple keyword urgency
                if "smell" in text.lower() or "school" in text.lower():
                    decision["priority_score"] = 95
                    decision["reasoning"] = "NLP analysis detected public health keywords (Smell/School)."
                else:
                    decision["priority_score"] = 60
                    decision["reasoning"] = "Standard citizen complaint."

            agent_memory.add_log("REASON", f"Analyzing Signal {signal['id'][:6]}...", decision["reasoning"])
            decisions.append(decision)

        # Sort by priority
        decisions.sort(key=lambda x: x["priority_score"], reverse=True)
        return decisions
