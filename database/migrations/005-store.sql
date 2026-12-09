CREATE TABLE product_favorites(owner_id TEXT NOT NULL REFERENCES accounts(id),product_id TEXT NOT NULL REFERENCES products(id),created_at INTEGER NOT NULL,PRIMARY KEY(owner_id,product_id)) STRICT;
CREATE TABLE shipping_addresses(id TEXT PRIMARY KEY,owner_id TEXT NOT NULL REFERENCES accounts(id),recipient TEXT NOT NULL,phone TEXT NOT NULL,region TEXT NOT NULL,detail TEXT NOT NULL,revision INTEGER NOT NULL CHECK(revision>=1),is_default INTEGER NOT NULL CHECK(is_default IN(0,1)),updated_at INTEGER NOT NULL) STRICT;
CREATE INDEX shipping_owner ON shipping_addresses(owner_id,id);
CREATE UNIQUE INDEX shipping_one_default ON shipping_addresses(owner_id) WHERE is_default=1;
CREATE TABLE order_shipping(order_id TEXT PRIMARY KEY REFERENCES orders(id),address_id TEXT NOT NULL,revision INTEGER NOT NULL,recipient TEXT NOT NULL,phone TEXT NOT NULL,region TEXT NOT NULL,detail TEXT NOT NULL) STRICT;
PRAGMA user_version=5;