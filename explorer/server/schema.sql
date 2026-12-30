-- Local schema proposal. This is not an applied D1 migration.
CREATE TABLE account_profiles (user_id TEXT PRIMARY KEY NOT NULL, public_id TEXT NOT NULL UNIQUE, display_name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE visitor_archives (owner_id TEXT PRIMARY KEY NOT NULL REFERENCES account_profiles(user_id) ON DELETE CASCADE, revision INTEGER NOT NULL CHECK(revision>=1), archive_json TEXT NOT NULL, last_operation_id TEXT NOT NULL, updated_at INTEGER NOT NULL);
