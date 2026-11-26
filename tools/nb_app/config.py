"""Paths and secret loading. Secrets are read, never printed or logged."""
import json
import os
from pathlib import Path

ROOT = Path(os.getenv("NT_ROOT", "/content/drive/MyDrive/novel_translator"))


def paths(root=None):
    r = Path(root) if root else ROOT
    r.mkdir(parents=True, exist_ok=True)
    return {
        "root": r,
        "db": r / "novel.db",
        "pool_config": r / "pool_config.json",
        "pool_state": r / "pool_state.json",
        "keys_json": r / "keys.json",
        "exports": r / "exports",
        "novels": r / "novels",           # one folder per novel, named by its id
    }


def make_resolver(root=None):
    """Returns resolve(name) -> key string. Order: Colab Secrets, env var, keys.json on Drive."""
    keys_json = paths(root)["keys_json"]

    def resolve(name):
        try:
            from google.colab import userdata
            v = userdata.get(name)
            if v and v.strip():
                return v.strip()
        except Exception:
            pass
        v = os.getenv(name)
        if v and v.strip():
            return v.strip()
        try:
            data = json.loads(keys_json.read_text(encoding="utf-8"))
            v = data.get(name)
            if v and str(v).strip():
                return str(v).strip()
        except Exception:
            pass
        raise KeyError(f"No secret named {name!r} (Colab Secrets, env, or keys.json)")

    return resolve


def key_names_present(cfg, resolve):
    """Which configured key names resolve? Returns (found, missing) as name lists. Never returns values."""
    names = []
    for m in cfg.get("models", []):
        for ks in m.get("keys", []):
            n = ks if isinstance(ks, str) else ks["name"]
            if n not in names:
                names.append(n)
    found, missing = [], []
    for n in names:
        try:
            resolve(n)
            found.append(n)
        except KeyError:
            missing.append(n)
    return found, missing


# ----------------------------------------------------------------------------- key entry form
import re as _re

_NAME_RE = _re.compile(r"^[A-Za-z0-9_]{1,40}$")


def _read_keys(root=None):
    p = paths(root)["keys_json"]
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return {}


def add_keys(text, root=None, sync_config=True):
    """Parse pasted keys and save them to keys.json on Drive. Never prints key values.

    One per line: `KEY`, `KEY,project_label` or `NAME=KEY[,project_label]`.
    Keys that share a Google Cloud project must share the same project_label.
    Lines starting with # are ignored. Returns a summary dict with names only."""
    P = paths(root)
    data = _read_keys(root)
    projects = data.get("_projects", {})
    have = {v: k for k, v in data.items() if not k.startswith("_")}
    added, dup, bad = [], 0, 0
    for line in (text or "").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        name = None
        if "=" in line:
            name, line = [x.strip() for x in line.split("=", 1)]
        parts = [x for x in _re.split(r"[,\s]+", line) if x]
        key, label = parts[0], (parts[1] if len(parts) > 1 else None)
        if len(key) < 20 or (name and not _NAME_RE.match(name)):
            bad += 1
            continue
        if key in have:
            dup += 1
            continue
        if not name:
            i = 1
            while f"GEMINI_KEY_{i}" in data:
                i += 1
            name = f"GEMINI_KEY_{i}"
        data[name], have[key] = key, name
        if label:
            projects[name] = label
        added.append(name)
    data["_projects"] = projects
    tmp = P["keys_json"].with_suffix(".tmp")
    tmp.write_text(json.dumps(data, indent=1), encoding="utf-8")
    os.replace(tmp, P["keys_json"])
    try:
        os.chmod(P["keys_json"], 0o600)
    except Exception:
        pass
    names = [k for k in data if not k.startswith("_")]
    if sync_config:
        sync_pool_config(root)
    return {"added": added, "duplicates": dup, "invalid": bad, "total": len(names), "names": names}


def remove_key(name, root=None):
    P = paths(root)
    data = _read_keys(root)
    data.pop(name, None)
    data.get("_projects", {}).pop(name, None)
    P["keys_json"].write_text(json.dumps(data, indent=1), encoding="utf-8")
    sync_pool_config(root)


def sync_pool_config(root=None):
    """Point every model in pool_config.json at all keys in keys.json (with project labels).
    Edit pool_config.json by hand if some keys should only serve some models."""
    P = paths(root)
    if not P["pool_config"].exists():
        return False
    data = _read_keys(root)
    projects = data.get("_projects", {})
    names = [k for k in data if not k.startswith("_")]
    specs = [{"name": n, "project": projects[n]} if n in projects else n for n in names]
    cfg = json.loads(P["pool_config"].read_text(encoding="utf-8"))
    for m in cfg.get("models", []):
        m["keys"] = list(specs)
    P["pool_config"].write_text(json.dumps(cfg, indent=1), encoding="utf-8")
    return True


def save_pool_config(cfg, root=None):
    """Persist edited limits/chains to Drive (config holds key NAMES only, never key values)."""
    P = paths(root)
    tmp = P["pool_config"].with_suffix(".tmp")
    tmp.write_text(json.dumps(cfg, indent=1, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, P["pool_config"])
