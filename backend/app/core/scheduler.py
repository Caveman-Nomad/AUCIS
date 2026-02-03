import asyncio
import logging
from app.services.ingestion import IngestionService
from app.services.intelligence import IntelligenceService
from app.services.action import ActionService
from app.services.learning import LearningService

# Setup logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("AUCIS-Core")

async def start_autonomous_loop():
    logger.info("Initializing AUCIS Autonomous Core...")
    
    ingestion = IngestionService()
    intelligence = IntelligenceService()
    action = ActionService()
    learning = LearningService()

    while True:
        try:
            # 1. SENSE: Ingest data
            data_batch = await ingestion.ingest_simulated_data()
            if data_batch:
                logger.info(f"SENSE: Ingested {len(data_batch)} new signals.")

            # 2. DECIDE: Analyze and Prioritize
            decisions = await intelligence.process_signals(data_batch)
            if decisions:
                logger.info(f"DECIDE: Made {len(decisions)} autonomous decisions.")

            # 3. ACT: Dispatch Tasks
            await action.dispatch_tasks(decisions)
            
            # 4. LEARN (Simulated update)
            await learning.update_simulated_model(decisions)

        except Exception as e:
            logger.error(f"Error in autonomous loop: {e}")

        # Loop simulation delay
        await asyncio.sleep(5)
