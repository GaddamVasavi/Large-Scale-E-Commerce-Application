import os
from typing import Generator
from core.logger import logger

class MockDbSession:
    def execute(self, query: str):
        return []

def get_db():
    session = MockDbSession()
    try:
        yield session
    finally:
        pass
