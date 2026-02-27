from __future__ import annotations

from typing import Any, Dict, Optional

import httpx


class ProviderClient:
    """Small HTTP client wrapper for sports-data providers.

    Supports common API key patterns:
    - Query param keys (e.g. apiKey=..., api_token=...)
    - Header keys (e.g. x-apisports-key, x-api-key)
    - Path-embedded keys (e.g. /api/v1/json/{key}/...)
    """

    def __init__(
        self,
        base_url: str,
        api_key: Optional[str] = None,
        *,
        api_key_query_param: Optional[str] = None,
        api_key_header: Optional[str] = None,
        api_key_in_path: bool = False,
        default_headers: Optional[Dict[str, str]] = None,
        timeout_s: float = 25,
    ):
        self.base_url = base_url.rstrip('/')
        self.api_key = api_key
        self.api_key_query_param = api_key_query_param
        self.api_key_header = api_key_header
        self.api_key_in_path = api_key_in_path
        self.default_headers = dict(default_headers or {})
        self.timeout_s = timeout_s

    def _build_url(self, path: str) -> str:
        rel = path.lstrip('/')
        if self.api_key_in_path and self.api_key:
            return f"{self.base_url}/{self.api_key}/{rel}"
        return f"{self.base_url}/{rel}"

    def _build_headers(self, headers: Optional[Dict[str, str]]) -> Dict[str, str]:
        h = dict(self.default_headers)
        if headers:
            h.update(headers)
        if self.api_key and self.api_key_header:
            h.setdefault(self.api_key_header, self.api_key)
        return h

    def _build_params(self, params: Optional[Dict[str, Any]]) -> Dict[str, Any]:
        p = dict(params or {})
        if self.api_key and self.api_key_query_param:
            p.setdefault(self.api_key_query_param, self.api_key)
        return p

    async def request(
        self,
        method: str,
        path: str,
        *,
        params: Optional[Dict[str, Any]] = None,
        headers: Optional[Dict[str, str]] = None,
        json: Any | None = None,
    ) -> httpx.Response:
        url = self._build_url(path)
        p = self._build_params(params)
        h = self._build_headers(headers)

        async with httpx.AsyncClient(timeout=self.timeout_s) as client:
            return await client.request(method, url, params=p, headers=h, json=json)
