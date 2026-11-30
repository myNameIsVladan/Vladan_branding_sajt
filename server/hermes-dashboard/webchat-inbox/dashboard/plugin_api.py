"""Chat inbox: rute dashboarda (iza prijave), koje samo prosljeđuju zahtjeve admin API-ju sajta.

Adresa sajta i token su u $HERMES_HOME/pai/webchat_admin.json (pravi ga instaliraj.sh). Token ne ide u browser.
Dodatak nema pristup bazi.
"""

from __future__ import annotations

import asyncio
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()
UUID = re.compile(r"^[0-9a-f-]{36}$")
ACTIONS = {"poruka", "preuzmi", "hermes", "zatvori", "obrisi"}


def _settings() -> tuple[str, str]:
    home = Path(os.environ.get("HERMES_HOME") or "/opt/data")
    try:
        data = json.loads((home / "pai" / "webchat_admin.json").read_text(encoding="utf-8"))
        url, token = str(data["url"]).rstrip("/"), str(data["token"])
    except (OSError, ValueError, KeyError) as exc:
        raise HTTPException(status_code=503, detail="Inbox nije podešen (webchat_admin.json)") from exc
    if not url.startswith("https://"):
        raise HTTPException(status_code=503, detail="Adresa sajta mora biti https")
    return url, token


def _call(method: str, query: str = "", body: dict | None = None) -> dict:
    url, token = _settings()
    request = urllib.request.Request(
        url + "/api/chat/admin" + query,
        data=json.dumps(body).encode() if body is not None else None,
        method=method,
        headers={"authorization": "Bearer " + token, "content-type": "application/json", "user-agent": "webchat-inbox"},
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return json.loads(response.read(2_000_000))
    except urllib.error.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"Sajt je odgovorio sa {exc.code}") from exc
    except (OSError, ValueError) as exc:
        raise HTTPException(status_code=502, detail="Sajt nije dostupan") from exc


@router.get("/conversations")
async def conversations():
    return await asyncio.to_thread(_call, "GET")


@router.get("/conversation/{conversation_id}")
async def conversation(conversation_id: str):
    if not UUID.match(conversation_id):
        raise HTTPException(status_code=400, detail="Neispravan razgovor")
    return await asyncio.to_thread(_call, "GET", "?" + urllib.parse.urlencode({"id": conversation_id}))


class Action(BaseModel):
    id: str
    akcija: str
    tekst: str = ""


@router.post("/action")
async def action(payload: Action):
    if not UUID.match(payload.id) or payload.akcija not in ACTIONS or len(payload.tekst) > 2000:
        raise HTTPException(status_code=400, detail="Neispravan zahtjev")
    return await asyncio.to_thread(_call, "POST", "", {"id": payload.id, "akcija": payload.akcija, "tekst": payload.tekst})
