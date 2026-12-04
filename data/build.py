import sqlite3,csv,datetime,json,os
p=os.path.join(os.path.dirname(__file__),'CHCC_business_database.sqlite')
c=sqlite3.connect(p)
c.executescript('''PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS sources(id INTEGER PRIMARY KEY, name TEXT NOT NULL, url TEXT, retrieved_at TEXT, notes TEXT);
CREATE TABLE IF NOT EXISTS businesses(id INTEGER PRIMARY KEY, name TEXT NOT NULL, normalized_name TEXT NOT NULL, website TEXT, public_phone TEXT, industry TEXT, ownership_claims TEXT, member_status TEXT NOT NULL DEFAULT 'not_member', verification TEXT NOT NULL DEFAULT 'unverified', created_at TEXT NOT NULL, UNIQUE(normalized_name,website));
CREATE TABLE IF NOT EXISTS locations(id INTEGER PRIMARY KEY,business_id INTEGER NOT NULL REFERENCES businesses(id), county TEXT CHECK(county IN ('Coryell','Bell','Lampasas') OR county IS NULL),city TEXT,public_address TEXT,service_area TEXT,location_type TEXT,public_display INTEGER NOT NULL DEFAULT 0, UNIQUE(business_id,county,city,public_address));
CREATE TABLE IF NOT EXISTS records(id INTEGER PRIMARY KEY,source_id INTEGER NOT NULL REFERENCES sources(id),source_record_id TEXT, business_id INTEGER REFERENCES businesses(id),location_id INTEGER REFERENCES locations(id),record_type TEXT,license_type TEXT,license_status TEXT,expiration_date TEXT,source_payload TEXT,imported_at TEXT NOT NULL, UNIQUE(source_id,source_record_id));
CREATE TABLE IF NOT EXISTS import_runs(id INTEGER PRIMARY KEY, source_id INTEGER REFERENCES sources(id), started_at TEXT, completed_at TEXT, fetched INTEGER DEFAULT 0, inserted INTEGER DEFAULT 0, skipped INTEGER DEFAULT 0, errors TEXT);
CREATE INDEX IF NOT EXISTS idx_locations_county ON locations(county); CREATE INDEX IF NOT EXISTS idx_businesses_name ON businesses(normalized_name);
''')
now=datetime.datetime.now(datetime.timezone.utc).isoformat()
sources=[('TDLR All Licenses','https://data.texas.gov/resource/7358-krk7.json','Official licensing records; individuals and residential addresses must not be published'),('Texas Permitted Sales Tax Locations','https://data.texas.gov/resource/jrea-zgmq.json','Verify county fields and dataset before ingesting'),('TABC Licenses','https://data.texas.gov/dataset/TABCLicenses/kguh-7q9z','Licenses do not equal restaurants'),('Business submitted directly','https://www.phoenixsecuritas.com','User-provided business details')]
for n,u,note in sources:c.execute('INSERT OR IGNORE INTO sources(name,url,retrieved_at,notes) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM sources WHERE url=?)',(n,u,now,note,u))
c.execute('INSERT OR IGNORE INTO businesses(name,normalized_name,website,public_phone,industry,member_status,verification,created_at) VALUES(?,?,?,?,?,?,?,?)',('Phoenix Securitas','phoenix securitas','https://www.phoenixsecuritas.com','512-387-2748','Insurance services','not_member','owner_submitted',now))
c.commit()
print('businesses',c.execute('SELECT count(*) FROM businesses').fetchone()[0]);print('locations',c.execute('SELECT count(*) FROM locations').fetchone()[0]);print('records',c.execute('SELECT count(*) FROM records').fetchone()[0]);c.close()
