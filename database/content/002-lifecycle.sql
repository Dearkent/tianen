CREATE TABLE content_series(root_id TEXT PRIMARY KEY REFERENCES content_items(id),latest_id TEXT NOT NULL REFERENCES content_items(id),active_id TEXT REFERENCES content_items(id)) STRICT;
CREATE TABLE content_versions(item_id TEXT PRIMARY KEY REFERENCES content_items(id),root_id TEXT NOT NULL REFERENCES content_series(root_id),previous_id TEXT UNIQUE REFERENCES content_items(id),version INTEGER NOT NULL CHECK(version>=1),UNIQUE(root_id,version)) STRICT;
CREATE TABLE content_withdrawals(item_id TEXT PRIMARY KEY REFERENCES content_items(id),actor_id TEXT NOT NULL REFERENCES content_actors(id),reason TEXT NOT NULL,at INTEGER NOT NULL) STRICT;
INSERT INTO content_series SELECT id,id,CASE WHEN status='PUBLISHED_LOCAL' THEN id ELSE NULL END FROM content_items;
INSERT INTO content_versions SELECT id,id,NULL,1 FROM content_items;
PRAGMA user_version=2;