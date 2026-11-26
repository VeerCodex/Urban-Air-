import time
from typing import Any, Dict, Optional, Tuple

class SimpleTTLCache:
    """Thread-safe in-memory cache with time-to-live expiration."""
    def __init__(self, default_ttl: int = 900):
        self._cache: Dict[str, Tuple[Any, float]] = {}
        self._default_ttl = default_ttl

    def get(self, key: str) -> Optional[Any]:
        if key not in self._cache:
            return None
        value, expiry = self._cache[key]
        if time.time() > expiry:
            del self._cache[key]
            return None
        return value

    def set(self, key: str, value: Any, ttl: Optional[int] = None) -> None:
        duration = ttl if ttl is not None else self._default_ttl
        self._cache[key] = (value, time.time() + duration)

    def clear(self) -> None:
        self._cache.clear()

# Global singleton cache instance
cache = SimpleTTLCache(default_ttl=900)

