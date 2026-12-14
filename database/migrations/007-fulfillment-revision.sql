ALTER TABLE fulfillment_lab ADD COLUMN tracking_revision INTEGER NOT NULL DEFAULT 0 CHECK(tracking_revision>=0);
UPDATE fulfillment_lab SET tracking_revision=1 WHERE stage IN ('SHIPPED','RECEIVED');
PRAGMA user_version=7;
