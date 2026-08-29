import random
import datetime
from typing import List, Dict, Any

/**
 * Synthetic Dataset Generator for Notifications ML Benchmarks
 */
class NotificationsSyntheticGenerator:
    def __init__(self, seed: int = 42):
        random.seed(seed)

    def generate_single_sample(self, index: int) -> Dict[str, Any]:
        """
        Produce realistic synthetic training observation
        """
        now = datetime.datetime.utcnow()
        return {
            "id": f"syn_notifications_{index}",
            "feature_alpha": round(random.uniform(0.01, 0.99), 4),
            "feature_beta": round(random.gauss(50.0, 15.0), 2),
            "feature_gamma": random.choice(["TIER_1", "TIER_2", "TIER_3"]),
            "status_flag": random.choice([True, True, True, False]),
            "timestamp": (now - datetime.timedelta(hours=index)).isoformat(),
            "target_label": 1 if random.random() > 0.8 else 0
        }

    def generate_batch(self, count: int = 100) -> List[Dict[str, Any]]:
        """
        Generate dataframe-ready records list
        """
        return [self.generate_single_sample(i) for i in range(count)]
