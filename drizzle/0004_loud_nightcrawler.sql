CREATE TABLE `hall_round_members` (
	`round_id` text NOT NULL,
	`user_id` text NOT NULL,
	`nickname` text NOT NULL,
	`ready` integer NOT NULL,
	`playing` integer NOT NULL,
	PRIMARY KEY(`round_id`, `user_id`),
	FOREIGN KEY (`round_id`) REFERENCES `hall_rounds`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_round_member_flags" CHECK("hall_round_members"."ready" IN (0,1) AND "hall_round_members"."playing" IN (0,1))
);
--> statement-breakpoint
CREATE TABLE `hall_round_pickups` (
	`round_id` text NOT NULL,
	`slot` integer NOT NULL,
	`user_id` text NOT NULL,
	`collected_at` integer NOT NULL,
	PRIMARY KEY(`round_id`, `slot`),
	FOREIGN KEY (`round_id`) REFERENCES `hall_rounds`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `account_profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_round_shell_slot" CHECK("hall_round_pickups"."slot" BETWEEN 0 AND 5)
);
--> statement-breakpoint
CREATE TABLE `hall_rounds` (
	`id` text PRIMARY KEY NOT NULL,
	`hall_id` text NOT NULL,
	`operation_id` text NOT NULL,
	`status` text NOT NULL,
	`revision` integer NOT NULL,
	`created_at` integer NOT NULL,
	`starts_at` integer,
	`deadline` integer NOT NULL,
	`ended_at` integer,
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_round_status" CHECK("hall_rounds"."status" IN ('lobby','active','complete','timeout','cancelled'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hall_round_operation` ON `hall_rounds` (`hall_id`,`operation_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `hall_one_open_round` ON `hall_rounds` (`hall_id`) WHERE "hall_rounds"."status" IN ('lobby','active');