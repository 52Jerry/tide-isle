CREATE TABLE `pet_archives` (
	`owner_id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`archive_json` text NOT NULL,
	`last_operation_id` text NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`owner_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "pet_revision_range" CHECK("pet_archives"."revision" >= 1 AND "pet_archives"."revision" <= 2147483647)
);
