CREATE TABLE member_profiles(owner_id TEXT PRIMARY KEY REFERENCES accounts(id),nickname TEXT NOT NULL CHECK(length(nickname) BETWEEN 1 AND 24),updated_at INTEGER NOT NULL) STRICT;
CREATE TABLE member_points(seq INTEGER PRIMARY KEY,owner_id TEXT NOT NULL REFERENCES accounts(id),kind TEXT NOT NULL CHECK(kind='CHECKIN'),day TEXT NOT NULL CHECK(length(day)=10),points INTEGER NOT NULL CHECK(points=10),created_at INTEGER NOT NULL,UNIQUE(owner_id,kind,day)) STRICT;
CREATE INDEX member_points_owner_seq ON member_points(owner_id,seq DESC);
CREATE TRIGGER member_points_no_update BEFORE UPDATE ON member_points BEGIN SELECT RAISE(ABORT,'APPEND_ONLY'); END;
CREATE TRIGGER member_points_no_delete BEFORE DELETE ON member_points BEGIN SELECT RAISE(ABORT,'APPEND_ONLY'); END;
PRAGMA user_version=4;