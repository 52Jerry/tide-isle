CREATE TABLE `hall_events` (
	`id` text PRIMARY KEY NOT NULL,
	`hall_id` text NOT NULL,
	`user_id` text NOT NULL,
	`operation_id` text NOT NULL,
	`kind` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_event_kind" CHECK("hall_events"."kind" = 'wave')
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hall_event_operation` ON `hall_events` (`hall_id`,`user_id`,`operation_id`);--> statement-breakpoint
CREATE TABLE `hall_invites` (
	`token_hash` text PRIMARY KEY NOT NULL,
	`hall_id` text NOT NULL,
	`operation_id` text NOT NULL,
	`max_uses` integer NOT NULL,
	`expires_at` integer NOT NULL,
	`revoked_at` integer,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_invite_capacity" CHECK("hall_invites"."max_uses" BETWEEN 1 AND 8)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hall_invite_operation` ON `hall_invites` (`hall_id`,`operation_id`);--> statement-breakpoint
CREATE TABLE `hall_lanterns` (
	`hall_id` text NOT NULL,
	`day` text NOT NULL,
	`slot` integer NOT NULL,
	`user_id` text NOT NULL,
	`created_at` integer NOT NULL,
	PRIMARY KEY(`hall_id`, `day`, `slot`),
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_lantern_slot" CHECK("hall_lanterns"."slot" BETWEEN 0 AND 2)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hall_lantern_person` ON `hall_lanterns` (`hall_id`,`day`,`user_id`);--> statement-breakpoint
CREATE TABLE `hall_members` (
	`hall_id` text NOT NULL,
	`user_id` text NOT NULL,
	`nickname` text NOT NULL,
	`status` text NOT NULL,
	`joined_at` integer NOT NULL,
	PRIMARY KEY(`hall_id`, `user_id`),
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_member_status" CHECK("hall_members"."status" IN ('active','removed'))
);
--> statement-breakpoint
CREATE TABLE `hall_redemptions` (
	`invite_hash` text NOT NULL,
	`user_id` text NOT NULL,
	`created_at` integer NOT NULL,
	PRIMARY KEY(`invite_hash`, `user_id`),
	FOREIGN KEY (`invite_hash`) REFERENCES `hall_invites`(`token_hash`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `halls` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_id` text NOT NULL,
	`title` text NOT NULL,
	`host_name` text NOT NULL,
	`description` text NOT NULL,
	`theme` text NOT NULL,
	`revision` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`owner_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_theme" CHECK("halls"."theme" IN ('ocean','slate','lavender')),
	CONSTRAINT "hall_revision" CHECK("halls"."revision" >= 1)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `halls_owner_id_unique` ON `halls` (`owner_id`);