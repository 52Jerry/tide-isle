CREATE TABLE `account_profiles` (
	`user_id` text PRIMARY KEY NOT NULL,
	`public_id` text NOT NULL,
	`display_name` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `account_profiles_public_id_unique` ON `account_profiles` (`public_id`);--> statement-breakpoint
CREATE TABLE `visitor_archives` (
	`owner_id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`archive_json` text NOT NULL,
	`last_operation_id` text NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`owner_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "visitor_revision_range" CHECK("visitor_archives"."revision" >= 1 AND "visitor_archives"."revision" <= 2147483647)
);
