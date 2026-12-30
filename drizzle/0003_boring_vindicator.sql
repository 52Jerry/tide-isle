CREATE TABLE `hall_presence` (
	`hall_id` text NOT NULL,
	`user_id` text NOT NULL,
	`lease_id` text NOT NULL,
	`generation` integer NOT NULL,
	`sequence` integer NOT NULL,
	`slot` integer,
	`x` real NOT NULL,
	`z` real NOT NULL,
	`heading` real NOT NULL,
	`seat_blend` real NOT NULL,
	`updated_at` integer NOT NULL,
	`expires_at` integer NOT NULL,
	PRIMARY KEY(`hall_id`, `user_id`),
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "presence_slot_range" CHECK("hall_presence"."slot" IS NULL OR "hall_presence"."slot" BETWEEN 0 AND 3),
	CONSTRAINT "presence_revision" CHECK("hall_presence"."generation" >= 1 AND "hall_presence"."sequence" >= 0),
	CONSTRAINT "presence_coordinates" CHECK("hall_presence"."x" BETWEEN -25.8 AND 25.8 AND "hall_presence"."z" BETWEEN -19.9 AND 19.9 AND "hall_presence"."seat_blend" BETWEEN 0 AND 1)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `presence_slot` ON `hall_presence` (`hall_id`,`slot`);