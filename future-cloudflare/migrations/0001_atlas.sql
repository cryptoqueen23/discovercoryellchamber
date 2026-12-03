PRAGMA foreign_keys=ON;
CREATE TABLE communities (
  id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE,
  latitude REAL CHECK(latitude BETWEEN -90 AND 90),
  longitude REAL CHECK(longitude BETWEEN -180 AND 180),
  coordinate_source TEXT
);
CREATE TABLE categories (
  id TEXT PRIMARY KEY, label_en TEXT NOT NULL, label_es TEXT NOT NULL
);
CREATE TABLE listings (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, community_id TEXT NOT NULL REFERENCES communities(id),
  category_id TEXT NOT NULL REFERENCES categories(id),
  website TEXT, address_public TEXT,
  location_visibility TEXT NOT NULL DEFAULT 'community_only' CHECK(location_visibility IN ('community_only','storefront','owner_authorized')),
  verification TEXT NOT NULL DEFAULT 'pending' CHECK(verification IN ('pending','official_site','cross_checked','public_source_only','owner_confirmed')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','retired')),
  checked_on TEXT CHECK(checked_on IS NULL OR date(checked_on) IS NOT NULL),
  review_note TEXT,
  CHECK(address_public IS NULL OR location_visibility IN ('storefront','owner_authorized'))
);
CREATE TABLE listing_sources (
  listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  url TEXT NOT NULL CHECK(url LIKE 'https://%'), role TEXT NOT NULL CHECK(role IN ('primary','corroboration')),
  checked_on TEXT NOT NULL, rights_note TEXT NOT NULL, PRIMARY KEY(listing_id,url)
);
CREATE TABLE moderation_queue (
  id TEXT PRIMARY KEY, listing_id TEXT REFERENCES listings(id), 
  kind TEXT NOT NULL CHECK(kind IN ('new','claim','correction')),
  submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, proposed_public_fields_json TEXT NOT NULL CHECK(json_valid(proposed_public_fields_json)),
  consent_version TEXT NOT NULL, consent_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued' CHECK(status IN ('queued','validated','rejected','applied','expired')),
  expires_at TEXT NOT NULL, reviewer_id TEXT, decided_at TEXT,
  CHECK(kind='new' OR listing_id IS NOT NULL)
);
-- Do not put identity documents, personal emails, or private evidence here.
-- Authenticate submitters separately and store only opaque, scoped claim references.
CREATE TABLE claim_challenges (
  id TEXT PRIMARY KEY, submission_id TEXT NOT NULL REFERENCES moderation_queue(id) ON DELETE CASCADE,
  challenge_digest TEXT NOT NULL UNIQUE, expires_at TEXT NOT NULL, redeemed_at TEXT
);
CREATE INDEX listings_lookup ON listings(status,community_id,category_id,name);
CREATE VIEW directory_public AS
  SELECT l.id,l.name,c.name AS city,l.category_id,x.label_en,x.label_es,l.website,l.address_public,l.verification,l.checked_on,
    (SELECT s.url FROM listing_sources s WHERE s.listing_id=l.id AND s.role='primary' ORDER BY s.url LIMIT 1) AS source
  FROM listings l JOIN communities c ON c.id=l.community_id JOIN categories x ON x.id=l.category_id
  WHERE l.status='published' AND l.verification IN ('official_site','cross_checked','owner_confirmed')
    AND l.checked_on IS NOT NULL AND EXISTS(SELECT 1 FROM listing_sources s WHERE s.listing_id=l.id AND s.role='primary');
