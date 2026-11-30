# Zaključava profil webchat: bez alata, bez memorije, bez MCP veza, svoj API ključ, razgovori se brišu poslije 7 dana.
# Pokreće se u Hermes kontejneru (radi ga postavi.sh). Ključ se nigdje ne ispisuje.
import os, secrets, site, sys

sys.path.insert(0, "/opt/hermes")
site.addsitedir("/opt/hermes/.venv/lib/python%d.%d/site-packages" % sys.version_info[:2])
from ruamel.yaml import YAML
from hermes_cli.tools_config import CONFIGURABLE_TOOLSETS
from toolsets import TOOLSETS

P = "/opt/data/profiles/webchat"
yaml = YAML(typ="safe", pure=True)
yaml.default_flow_style = False
names = sorted({k for k, *_ in CONFIGURABLE_TOOLSETS} | {k for k in TOOLSETS if not k.startswith("hermes-")})
with open(P + "/config.yaml") as f:
    cfg = yaml.load(f) or {}
platforms = ["api_server", "cli", "cron", "telegram", "discord", "whatsapp", "slack", "signal", "qqbot", "webhook"]
cfg["platform_toolsets"] = {p: [] for p in platforms}
cfg["toolsets"] = []
cfg["mcp_servers"] = {}
cfg["plugins"] = {"enabled": []}
cfg["memory"] = {"memory_enabled": False, "user_profile_enabled": False, "nudge_interval": 0, "provider": ""}
cfg["agent"] = {"max_turns": 1, "reasoning_effort": "low", "disabled_toolsets": names}
cfg["sessions"] = {"auto_prune": True, "retention_days": 7, "min_interval_hours": 24}
with open(P + "/config.yaml", "w") as f:
    yaml.dump(cfg, f)

key = None
with open(P + "/.env") as f:
    for line in f:
        if line.startswith("API_SERVER_KEY="):
            key = line.strip().split("=", 1)[1]
key = key or secrets.token_hex(32)
fd = os.open(P + "/.env", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
os.write(fd, ("API_SERVER_KEY=%s\n" % key).encode())
os.close(fd)
print("webchat: alati ugašeni (%d grupa), .env sadrži samo svoj ključ" % len(names))
