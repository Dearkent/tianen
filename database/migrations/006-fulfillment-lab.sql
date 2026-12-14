CREATE TABLE fulfillment_lab(
 order_id TEXT PRIMARY KEY REFERENCES orders(id),
 stage TEXT NOT NULL CHECK(stage IN ('READY','SHIPPED','RECEIVED')),
 carrier TEXT, tracking TEXT, shipped_at INTEGER, received_at INTEGER,
 CHECK((stage='READY' AND carrier IS NULL AND tracking IS NULL AND shipped_at IS NULL AND received_at IS NULL) OR
 (stage='SHIPPED' AND carrier IS NOT NULL AND tracking IS NOT NULL AND shipped_at IS NOT NULL AND received_at IS NULL) OR
 (stage='RECEIVED' AND carrier IS NOT NULL AND tracking IS NOT NULL AND shipped_at IS NOT NULL AND received_at IS NOT NULL))
) STRICT;
CREATE TABLE settlement_lab(
 order_id TEXT PRIMARY KEY REFERENCES fulfillment_lab(order_id),
 gross_cents INTEGER NOT NULL CHECK(gross_cents>0),
 created_at INTEGER NOT NULL,
 status TEXT NOT NULL CHECK(status='SIMULATED_PENDING')
) STRICT;
PRAGMA user_version=6;
