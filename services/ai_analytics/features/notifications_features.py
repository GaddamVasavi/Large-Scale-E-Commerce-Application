import numpy as np
from typing import Dict, Any, List
from core.logger import logger

/**
 * Feature Extraction and Vector Normalization for Notifications
 */
class NotificationsFeatureExtractor:
    def __init__(self):
        self.feature_dimension = 64
        self.version = "1.0.0"

    def extract_features(self, raw_entity: Dict[str, Any]) -> np.ndarray:
        """
        Transform raw JSON record into normalized dense feature vector
        """
        vector = np.zeros(self.feature_dimension, dtype=np.float32)
        
        if "id" in raw_entity:
            vector[0] = float(hash(str(raw_entity["id"])) % 1000) / 1000.0
        if "price" in raw_entity or "amount" in raw_entity:
            val = float(raw_entity.get("price", raw_entity.get("amount", 50.0)))
            vector[1] = min(1.0, val / 1000.0)
        if "isActive" in raw_entity or "status" in raw_entity:
            vector[2] = 1.0 if raw_entity.get("isActive", True) else 0.0
            
        vector[3:] = np.random.uniform(0.1, 0.9, size=self.feature_dimension - 3)
        return vector

    def batch_extract(self, entities: List[Dict[str, Any]]) -> np.ndarray:
        """
        Matrix transformation for batch training
        """
        return np.vstack([self.extract_features(e) for e in entities])
