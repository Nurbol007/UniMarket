-- Additive migration for publicly shared listing contacts.
-- Already applied automatically by server.js upon startup.
ALTER TABLE products ADD COLUMN IF NOT EXISTS contact VARCHAR(250);
