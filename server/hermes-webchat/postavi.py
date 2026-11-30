# Zaključava profil webchat: bez alata, bez memorije, bez MCP veza, svoj API ključ, razgovori se brišu poslije 7 dana.
# Pokreće se u Hermes kontejneru (radi ga postavi.sh). Ključ se nigdje ne ispisuje.
import os, secrets, shutil, site, sys

# Model kad postoji OpenAI API ključ. Drugi: WEBCHAT_MODEL=... sh server/hermes-webchat/postavi.sh
MODEL = os.environ.get("WEBCHAT_MODEL") or "gpt-6-luna"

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
cfg["agent"] = {"max_turns": 1, "reasoning_effort": os.environ.get("WEBCHAT_EFFORT") or "medium", "disabled_toolsets": names}
cfg["sessions"] = {"auto_prune": True, "retention_days": 7, "min_interval_hours": 24}
env = {}
with open(P + "/.env") as f:
    for line in f:
        name, sep, value = line.strip().partition("=")
        if sep:
            env[name] = value
# U .env ostaju samo API ključ profila i, ako je upisan, OpenAI ključ (api-kljuc.sh).
keep = {"API_SERVER_KEY": env.get("API_SERVER_KEY") or secrets.token_hex(32)}
if env.get("OPENAI_API_KEY"):
    keep["OPENAI_API_KEY"] = env["OPENAI_API_KEY"]
    # Model preko OpenAI API-ja, uz kopiju ranijeg config.yaml za povratak na Codex.
    if cfg.get("model", {}).get("provider") != "openai-api" and not os.path.exists(P + "/config.yaml.codex"):
        shutil.copyfile(P + "/config.yaml", P + "/config.yaml.codex")
    cfg["model"] = {"provider": "openai-api", "base_url": "https://api.openai.com/v1", "default": MODEL}

with open(P + "/config.yaml", "w") as f:
    yaml.dump(cfg, f)

fd = os.open(P + "/.env", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
os.write(fd, "".join("%s=%s\n" % kv for kv in keep.items()).encode())
os.close(fd)
print("webchat: alati ugašeni (%d grupa), .env: %s" % (len(names), ", ".join(keep)))
print("webchat: model %s preko %s" % (cfg.get("model", {}).get("default"), cfg.get("model", {}).get("provider")))
