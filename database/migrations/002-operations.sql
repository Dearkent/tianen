CREATE TABLE inventory_events(id INTEGER PRIMARY KEY,sku_id TEXT NOT NULL REFERENCES skus(id),delta INTEGER NOT NULL,reason TEXT NOT NULL CHECK(reason IN ('OPENING','CREATE','ADJUST','RESERVE','CANCEL','EXPIRE')),ref_id TEXT NOT NULL,at INTEGER NOT NULL) STRICT;
INSERT INTO inventory_events(sku_id,delta,reason,ref_id,at) SELECT id,available,'OPENING','migration-v2',0 FROM skus;
CREATE TABLE carts(owner_id TEXT NOT NULL REFERENCES accounts(id),sku_id TEXT NOT NULL REFERENCES skus(id),qty INTEGER NOT NULL CHECK(qty BETWEEN 1 AND 99),PRIMARY KEY(owner_id,sku_id)) STRICT;
CREATE TABLE expiry_events(order_id TEXT PRIMARY KEY REFERENCES orders(id),at INTEGER NOT NULL) STRICT;
CREATE INDEX order_expiry_idx ON orders(status,created_at);
PRAGMA user_version=2;