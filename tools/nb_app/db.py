"""SQLite on Drive. Safe defaults for a FUSE-mounted Drive folder:
- rollback journal (DELETE), not WAL, because WAL's shared-memory file is unreliable on Drive
- one writer at a time (thread lock), every write is its own committed transaction
- connections are per-thread; use write() for changes and read() for queries
"""
import sqlite3
import threading
import time
from contextlib import contextmanager

SCHEMA = """
CREATE TABLE IF NOT EXISTS novels(
  id INTEGER PRIMARY KEY, title TEXT NOT NULL, created REAL);

CREATE TABLE IF NOT EXISTS chapters(
  id INTEGER PRIMARY KEY,
  novel_id INTEGER NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
  number INTEGER NOT NULL,
  title_raw TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  raw_text TEXT NOT NULL,
  text_en TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'raw' CHECK(status IN ('raw','translated','glossary')),
  model TEXT NOT NULL DEFAULT '',
  error TEXT NOT NULL DEFAULT '',
  glossary_mode TEXT NOT NULL DEFAULT '',   -- 'tags' (text holds {{id}} tags), 'plain' (names baked in), 'none'
  terms_used TEXT NOT NULL DEFAULT '{}',    -- JSON {term_id: main_version} the translation was made with
  warn TEXT NOT NULL DEFAULT '',
  updated REAL,
  UNIQUE(novel_id, number));

CREATE TABLE IF NOT EXISTS translation_cache(
  hash TEXT PRIMARY KEY, response TEXT NOT NULL, created REAL);

CREATE TABLE IF NOT EXISTS novel_settings(
  novel_id INTEGER NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
  key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY(novel_id, key));

CREATE TABLE IF NOT EXISTS replace_rules(
  id INTEGER PRIMARY KEY,
  novel_id INTEGER NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
  find TEXT NOT NULL, replace TEXT NOT NULL DEFAULT '',
  is_regex INTEGER NOT NULL DEFAULT 0, ignore_case INTEGER NOT NULL DEFAULT 0,
  enabled INTEGER NOT NULL DEFAULT 1, position INTEGER NOT NULL DEFAULT 0);

CREATE TABLE IF NOT EXISTS glossary_terms(
  id INTEGER PRIMARY KEY,
  novel_id INTEGER NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
  zh TEXT NOT NULL,
  en TEXT NOT NULL,                       -- the current main English name
  type TEXT NOT NULL DEFAULT 'other',     -- character/place/skill/item/other
  gender TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'auto' CHECK(status IN ('auto','locked')),
  source TEXT NOT NULL DEFAULT 'llm' CHECK(source IN ('llm','user','import')),
  conflict INTEGER NOT NULL DEFAULT 0,    -- a rival rendering keeps being proposed
  main_version INTEGER NOT NULL DEFAULT 1,-- bumps when the main name changes (marks chapters stale)
  freq INTEGER NOT NULL DEFAULT 0,
  created REAL, updated REAL,
  UNIQUE(novel_id, zh));

CREATE TABLE IF NOT EXISTS glossary_variants(
  id INTEGER PRIMARY KEY,
  term_id INTEGER NOT NULL REFERENCES glossary_terms(id) ON DELETE CASCADE,
  en TEXT NOT NULL COLLATE NOCASE,
  source TEXT NOT NULL CHECK(source IN ('glossary','user','machine')),
  count INTEGER NOT NULL DEFAULT 1,
  UNIQUE(term_id, en));

CREATE TABLE IF NOT EXISTS glossary_batches(
  novel_id INTEGER NOT NULL, batch_key TEXT NOT NULL, done REAL, n_terms INTEGER,
  PRIMARY KEY(novel_id, batch_key));

CREATE TABLE IF NOT EXISTS glossary_rejects(
  novel_id INTEGER NOT NULL, zh TEXT NOT NULL, PRIMARY KEY(novel_id, zh));
"""


class Database:
    def __init__(self, path, journal="DELETE"):
        self.path, self.journal = str(path), journal
        self._local = threading.local()
        self._wlock = threading.RLock()
        c = self._conn()
        c.executescript(SCHEMA)
        self._migrate(c)

    @staticmethod
    def _migrate(c):
        have = {r[1] for r in c.execute("PRAGMA table_info(chapters)")}
        for col, ddl in (("glossary_mode", "TEXT NOT NULL DEFAULT ''"),
                         ("terms_used", "TEXT NOT NULL DEFAULT '{}'"),
                         ("warn", "TEXT NOT NULL DEFAULT ''")):
            if col not in have:
                c.execute(f"ALTER TABLE chapters ADD COLUMN {col} {ddl}")

    def _conn(self):
        c = getattr(self._local, "conn", None)
        if c is None:
            c = sqlite3.connect(self.path, timeout=60, isolation_level=None, check_same_thread=False)
            c.row_factory = sqlite3.Row
            c.execute("PRAGMA foreign_keys=ON")
            c.execute(f"PRAGMA journal_mode={self.journal}")
            c.execute("PRAGMA synchronous=FULL")
            c.execute("PRAGMA busy_timeout=60000")
            self._local.conn, self._local.depth = c, 0
        return c

    def read(self):
        return self._conn()

    @contextmanager
    def write(self):
        """Atomic write transaction. Nesting is allowed (inner blocks join the outer one)."""
        with self._wlock:
            c = self._conn()
            if self._local.depth > 0:
                self._local.depth += 1
                try:
                    yield c
                finally:
                    self._local.depth -= 1
                return
            c.execute("BEGIN IMMEDIATE")
            self._local.depth = 1
            try:
                yield c
                c.execute("COMMIT")
            except BaseException:
                c.execute("ROLLBACK")
                raise
            finally:
                self._local.depth = 0

    def close(self):
        c = getattr(self._local, "conn", None)
        if c:
            c.close()
            self._local.conn = None
