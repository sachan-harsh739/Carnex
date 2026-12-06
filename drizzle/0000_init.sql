CREATE TABLE `audit_logs` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned,
	`action` varchar(60) NOT NULL,
	`ip` varchar(45),
	`meta` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bookings` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`reference_code` varchar(20) NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`offer_id` bigint unsigned NOT NULL,
	`dealer_id` bigint unsigned NOT NULL,
	`car_id` bigint unsigned NOT NULL,
	`variant_id` bigint unsigned NOT NULL,
	`color_name` varchar(60) NOT NULL,
	`on_road_price` int unsigned NOT NULL,
	`booking_amount` int unsigned NOT NULL,
	`status` enum('requested','stock_confirmed','declined','cancelled','expired') NOT NULL DEFAULT 'requested',
	`payment_status` enum('not_started','pending','paid','refunded') NOT NULL DEFAULT 'not_started',
	`buyer_note` varchar(500),
	`dealer_note` varchar(500),
	`stock_confirmed_at` datetime,
	`reserved_until` datetime,
	`cancelled_at` datetime,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookings_id` PRIMARY KEY(`id`),
	CONSTRAINT `bookings_ref_uq` UNIQUE(`reference_code`)
);
--> statement-breakpoint
CREATE TABLE `car_images` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`car_id` bigint unsigned NOT NULL,
	`view` enum('front','front34','left','rear34','rear','right','top','interior') NOT NULL,
	`label` varchar(40) NOT NULL,
	`url` varchar(500),
	`sort_order` int unsigned NOT NULL DEFAULT 0,
	CONSTRAINT `car_images_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `car_variants` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`car_id` bigint unsigned NOT NULL,
	`name` varchar(80) NOT NULL,
	`engine` varchar(60) NOT NULL,
	`fuel_type` enum('petrol','diesel','cng','electric') NOT NULL,
	`transmission` varchar(30) NOT NULL,
	`ex_showroom_price` int unsigned NOT NULL,
	`is_most_booked` boolean NOT NULL DEFAULT false,
	`sort_order` int unsigned NOT NULL DEFAULT 0,
	CONSTRAINT `car_variants_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cars` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`slug` varchar(120) NOT NULL,
	`brand` varchar(60) NOT NULL,
	`model` varchar(80) NOT NULL,
	`body_type` enum('suv','hatch','sedan','mpv') NOT NULL,
	`type_label` varchar(40) NOT NULL,
	`description` text NOT NULL,
	`fuel_types` json NOT NULL,
	`transmission_kinds` json NOT NULL,
	`transmission_label` varchar(60) NOT NULL,
	`seats_min` int unsigned NOT NULL,
	`seats_max` int unsigned NOT NULL,
	`price_min` int unsigned NOT NULL,
	`price_max` int unsigned NOT NULL,
	`engines` varchar(120) NOT NULL,
	`boot_space_litres` int unsigned,
	`mileage` varchar(60),
	`waiting_period` varchar(120),
	`colors` json NOT NULL,
	`art_shape` enum('suv','hatch','sedan') NOT NULL,
	`art_color` varchar(7) NOT NULL,
	`has_360` boolean NOT NULL DEFAULT true,
	`popularity` int unsigned NOT NULL DEFAULT 0,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cars_id` PRIMARY KEY(`id`),
	CONSTRAINT `cars_slug_uq` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `dealer_applications` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`reference_code` varchar(20) NOT NULL,
	`legal_name` varchar(200) NOT NULL,
	`gstin` varchar(15) NOT NULL,
	`pincode` varchar(6) NOT NULL,
	`owner_name` varchar(120) NOT NULL,
	`owner_pan` varchar(10) NOT NULL,
	`email` varchar(255) NOT NULL,
	`mobile` varchar(10) NOT NULL,
	`brands` json NOT NULL,
	`terms_accepted_at` datetime NOT NULL,
	`status` enum('submitted','under_review','approved','rejected') NOT NULL DEFAULT 'submitted',
	`review_note` varchar(500),
	`reviewed_by` bigint unsigned,
	`reviewed_at` datetime,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dealer_applications_id` PRIMARY KEY(`id`),
	CONSTRAINT `dealer_applications_ref_uq` UNIQUE(`reference_code`)
);
--> statement-breakpoint
CREATE TABLE `dealer_documents` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`application_id` bigint unsigned NOT NULL,
	`doc_type` enum('trade_certificate','gst_registration','manufacturer_loa') NOT NULL,
	`original_name` varchar(255) NOT NULL,
	`stored_name` varchar(100) NOT NULL,
	`mime_type` varchar(100) NOT NULL,
	`size_bytes` int unsigned NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dealer_documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dealer_offers` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`dealer_id` bigint unsigned NOT NULL,
	`car_id` bigint unsigned NOT NULL,
	`variant_id` bigint unsigned NOT NULL,
	`ex_showroom` int unsigned NOT NULL,
	`dealer_discount` int unsigned NOT NULL DEFAULT 0,
	`manufacturer_benefits` int unsigned NOT NULL DEFAULT 0,
	`rto_road_tax` int unsigned NOT NULL,
	`insurance` int unsigned NOT NULL,
	`accessories` int unsigned NOT NULL DEFAULT 0,
	`other_charges` int unsigned NOT NULL DEFAULT 0,
	`on_road_price` int unsigned NOT NULL,
	`booking_amount` int unsigned NOT NULL DEFAULT 25000,
	`stock_status` enum('in_stock','in_transit','to_order') NOT NULL,
	`delivery_date` date NOT NULL,
	`valid_until` date NOT NULL,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dealer_offers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dealers` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`application_id` bigint unsigned,
	`legal_name` varchar(200) NOT NULL,
	`masked_name` varchar(20) NOT NULL,
	`gstin` varchar(15) NOT NULL,
	`pincode` varchar(6) NOT NULL,
	`city` varchar(80) NOT NULL DEFAULT 'Noida',
	`owner_name` varchar(120) NOT NULL,
	`email` varchar(255) NOT NULL,
	`mobile` varchar(10) NOT NULL,
	`brands` json NOT NULL,
	`reliability_pct` int unsigned NOT NULL DEFAULT 90,
	`status` enum('active','suspended') NOT NULL DEFAULT 'active',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dealers_id` PRIMARY KEY(`id`),
	CONSTRAINT `dealers_gstin_uq` UNIQUE(`gstin`)
);
--> statement-breakpoint
CREATE TABLE `faqs` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`category` enum('getting-started','offers','prices','booking','finance','delivery','privacy','dealers') NOT NULL,
	`question` varchar(255) NOT NULL,
	`answer` text NOT NULL,
	`is_popular` boolean NOT NULL DEFAULT false,
	`is_published` boolean NOT NULL DEFAULT true,
	`sort_order` int unsigned NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `faqs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `otp_verifications` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`purpose` enum('email_verify','password_reset') NOT NULL,
	`email` varchar(255) NOT NULL,
	`code_hash` varchar(64) NOT NULL,
	`attempts` int unsigned NOT NULL DEFAULT 0,
	`expires_at` datetime NOT NULL,
	`consumed_at` datetime,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `otp_verifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rate_limits` (
	`bucket_key` varchar(191) NOT NULL,
	`count` int unsigned NOT NULL,
	`window_start` datetime NOT NULL,
	CONSTRAINT `rate_limits_bucket_key` PRIMARY KEY(`bucket_key`)
);
--> statement-breakpoint
CREATE TABLE `support_tickets` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`reference_code` varchar(20) NOT NULL,
	`user_id` bigint unsigned,
	`type` enum('contact','problem') NOT NULL,
	`category` varchar(40) NOT NULL,
	`name` varchar(120) NOT NULL,
	`email` varchar(255) NOT NULL,
	`booking_ref` varchar(20),
	`subject` varchar(160) NOT NULL,
	`message` text NOT NULL,
	`status` enum('open','in_progress','resolved','closed') NOT NULL DEFAULT 'open',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `support_tickets_id` PRIMARY KEY(`id`),
	CONSTRAINT `support_tickets_ref_uq` UNIQUE(`reference_code`)
);
--> statement-breakpoint
CREATE TABLE `trusted_devices` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`token_hash` varchar(64) NOT NULL,
	`expires_at` datetime NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trusted_devices_id` PRIMARY KEY(`id`),
	CONSTRAINT `trusted_devices_token_uq` UNIQUE(`token_hash`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`email` varchar(255) NOT NULL,
	`password_hash` varchar(100) NOT NULL,
	`full_name` varchar(120) NOT NULL,
	`mobile` varchar(10),
	`pincode` varchar(6),
	`role` enum('buyer','dealer_owner','dealer_staff','admin') NOT NULL DEFAULT 'buyer',
	`dealer_id` bigint unsigned,
	`email_verified_at` datetime,
	`terms_accepted_at` datetime,
	`whatsapp_consent` boolean NOT NULL DEFAULT false,
	`marketing_consent` boolean NOT NULL DEFAULT false,
	`totp_secret_enc` varchar(255),
	`totp_enabled` boolean NOT NULL DEFAULT false,
	`backup_codes` json,
	`failed_login_count` int unsigned NOT NULL DEFAULT 0,
	`locked_until` datetime,
	`token_version` int unsigned NOT NULL DEFAULT 0,
	`last_login_at` datetime,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_uq` UNIQUE(`email`)
);
--> statement-breakpoint
ALTER TABLE `bookings` ADD CONSTRAINT `bookings_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bookings` ADD CONSTRAINT `bookings_offer_id_dealer_offers_id_fk` FOREIGN KEY (`offer_id`) REFERENCES `dealer_offers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bookings` ADD CONSTRAINT `bookings_dealer_id_dealers_id_fk` FOREIGN KEY (`dealer_id`) REFERENCES `dealers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bookings` ADD CONSTRAINT `bookings_car_id_cars_id_fk` FOREIGN KEY (`car_id`) REFERENCES `cars`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bookings` ADD CONSTRAINT `bookings_variant_id_car_variants_id_fk` FOREIGN KEY (`variant_id`) REFERENCES `car_variants`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `car_images` ADD CONSTRAINT `car_images_car_id_cars_id_fk` FOREIGN KEY (`car_id`) REFERENCES `cars`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `car_variants` ADD CONSTRAINT `car_variants_car_id_cars_id_fk` FOREIGN KEY (`car_id`) REFERENCES `cars`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `dealer_documents` ADD CONSTRAINT `dealer_documents_application_id_dealer_applications_id_fk` FOREIGN KEY (`application_id`) REFERENCES `dealer_applications`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `dealer_offers` ADD CONSTRAINT `dealer_offers_dealer_id_dealers_id_fk` FOREIGN KEY (`dealer_id`) REFERENCES `dealers`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `dealer_offers` ADD CONSTRAINT `dealer_offers_car_id_cars_id_fk` FOREIGN KEY (`car_id`) REFERENCES `cars`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `dealer_offers` ADD CONSTRAINT `dealer_offers_variant_id_car_variants_id_fk` FOREIGN KEY (`variant_id`) REFERENCES `car_variants`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `dealers` ADD CONSTRAINT `dealers_application_id_dealer_applications_id_fk` FOREIGN KEY (`application_id`) REFERENCES `dealer_applications`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `otp_verifications` ADD CONSTRAINT `otp_verifications_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `support_tickets` ADD CONSTRAINT `support_tickets_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `trusted_devices` ADD CONSTRAINT `trusted_devices_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_dealer_id_dealers_id_fk` FOREIGN KEY (`dealer_id`) REFERENCES `dealers`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `audit_logs_user_idx` ON `audit_logs` (`user_id`);--> statement-breakpoint
CREATE INDEX `audit_logs_action_idx` ON `audit_logs` (`action`);--> statement-breakpoint
CREATE INDEX `bookings_user_idx` ON `bookings` (`user_id`);--> statement-breakpoint
CREATE INDEX `bookings_dealer_idx` ON `bookings` (`dealer_id`,`status`);--> statement-breakpoint
CREATE INDEX `car_images_car_idx` ON `car_images` (`car_id`);--> statement-breakpoint
CREATE INDEX `car_variants_car_idx` ON `car_variants` (`car_id`);--> statement-breakpoint
CREATE INDEX `cars_body_idx` ON `cars` (`body_type`);--> statement-breakpoint
CREATE INDEX `cars_price_idx` ON `cars` (`price_min`);--> statement-breakpoint
CREATE INDEX `cars_brand_idx` ON `cars` (`brand`);--> statement-breakpoint
CREATE INDEX `dealer_applications_email_idx` ON `dealer_applications` (`email`);--> statement-breakpoint
CREATE INDEX `dealer_applications_status_idx` ON `dealer_applications` (`status`);--> statement-breakpoint
CREATE INDEX `dealer_documents_app_idx` ON `dealer_documents` (`application_id`);--> statement-breakpoint
CREATE INDEX `offers_variant_idx` ON `dealer_offers` (`variant_id`,`is_active`);--> statement-breakpoint
CREATE INDEX `offers_car_idx` ON `dealer_offers` (`car_id`,`is_active`);--> statement-breakpoint
CREATE INDEX `offers_dealer_idx` ON `dealer_offers` (`dealer_id`);--> statement-breakpoint
CREATE INDEX `dealers_status_idx` ON `dealers` (`status`);--> statement-breakpoint
CREATE INDEX `faqs_category_idx` ON `faqs` (`category`,`is_published`);--> statement-breakpoint
CREATE INDEX `otp_user_purpose_idx` ON `otp_verifications` (`user_id`,`purpose`);--> statement-breakpoint
CREATE INDEX `otp_code_idx` ON `otp_verifications` (`code_hash`);--> statement-breakpoint
CREATE INDEX `support_tickets_status_idx` ON `support_tickets` (`status`);--> statement-breakpoint
CREATE INDEX `support_tickets_user_idx` ON `support_tickets` (`user_id`);--> statement-breakpoint
CREATE INDEX `users_dealer_idx` ON `users` (`dealer_id`);