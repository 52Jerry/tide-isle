CREATE TABLE `friendships` (
	`id` text PRIMARY KEY NOT NULL,
	`low_id` text NOT NULL,
	`high_id` text NOT NULL,
	`sender_id` text NOT NULL,
	`status` text NOT NULL,
	`revision` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`low_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`high_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`sender_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "friendship_order" CHECK("friendships"."low_id" < "friendships"."high_id"),
	CONSTRAINT "friendship_sender" CHECK("friendships"."sender_id" IN ("friendships"."low_id","friendships"."high_id")),
	CONSTRAINT "friendship_status" CHECK("friendships"."status" IN ('pending','accepted','declined','cancelled','removed')),
	CONSTRAINT "friendship_revision" CHECK("friendships"."revision" >= 1)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `friendship_pair` ON `friendships` (`low_id`,`high_id`);--> statement-breakpoint
ALTER TABLE `hall_members` ADD `source` text DEFAULT 'invite' NOT NULL;