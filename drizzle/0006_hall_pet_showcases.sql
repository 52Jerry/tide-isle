CREATE TABLE `hall_pet_showcases` (
	`hall_id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`profile_json` text,
	FOREIGN KEY (`hall_id`) REFERENCES `halls`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "hall_pet_revision_range" CHECK("hall_pet_showcases"."revision" >= 1 AND "hall_pet_showcases"."revision" <= 2147483647)
);
