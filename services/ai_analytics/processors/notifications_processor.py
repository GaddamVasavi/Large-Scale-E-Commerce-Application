import numpy as np
import datetime
from typing import Dict, Any, List
from core.logger import logger

/**
 * Data Pipeline Feature Processor for Notifications
 */
class NotificationsDataProcessor:
    def __init__(self):
        self.scaler_mean = 0.5
        self.scaler_std = 0.25
        self.version = "1.1.0"

    def process_record(self, raw_input: Dict[str, Any]) -> Dict[str, Any]:
        """
        Normalize and enrich observation for downstream model ingestion
        """
        try:
            # Extract timestamps
            event_time = raw_input.get("timestamp", datetime.datetime.utcnow().isoformat())
            dt = datetime.datetime.fromisoformat(event_time.replace("Z", "+00:00")) if "T" in event_time else datetime.datetime.utcnow()
            
            hour_sin = np.sin(2 * np.pi * dt.hour / 24.0)
            hour_cos = np.cos(2 * np.pi * dt.hour / 24.0)
            day_of_week = dt.weekday()
            
            return {
                "entity_id": raw_input.get("id", "unknown"),
                "processed_features": {
                    "hour_sin": round(float(hour_sin), 4),
                    "hour_cos": round(float(hour_cos), 4),
                    "day_of_week": day_of_week,
                    "normalized_weight": round(float(np.clip((raw_input.get("score", 0.5) - self.scaler_mean) / self.scaler_std, -3.0, 3.0)), 4)
                },
                "status": "VALIDATED"
            }
        except Exception as e:
            logger.error(f"Error in notifications processor: {str(e)}")
            return {
                "entity_id": raw_input.get("id", "unknown"),
                "status": "FALLBACK",
                "processed_features": {"hour_sin": 0.0, "hour_cos": 1.0, "day_of_week": 0}
            }

    def process_stream(self, records: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Batch processing over event stream
        """
        return [self.process_record(r) for r in records]
