CREATE TABLE "ground_freight" (
	"id" serial PRIMARY KEY NOT NULL,
	"vendor" text,
	"factory_name" text,
	"origin_country" text,
	"destination_country" text,
	"destination_warehouse" text,
	"container_type" text,
	"cost_detail" text,
	"value" real,
	"cost_group" text,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "hts_codes" (
	"hts_code" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"hts_category" text,
	"min_value" real,
	"max_value" real,
	"type" text,
	"duty" real,
	"cost_group" text,
	"hts_product_subtype" text,
	"fixed_duty_per_piece" real,
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "incoterm_cost_group" (
	"id" serial PRIMARY KEY NOT NULL,
	"cost_group" text NOT NULL,
	"vendor" text NOT NULL,
	"country" text NOT NULL,
	"incoterm" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inland_parameters" (
	"id" serial PRIMARY KEY NOT NULL,
	"inland_type" text,
	"port" text,
	"country" text,
	"zip_code" integer,
	"value" real,
	"cost_group" text,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "ocean_freight" (
	"id" serial PRIMARY KEY NOT NULL,
	"origin_port" text,
	"origin_country" text,
	"destination_port" text,
	"destination_country" text,
	"container_type" text,
	"value" real,
	"cost_group" text,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "port_cost" (
	"id" serial PRIMARY KEY NOT NULL,
	"logistic_cost" text,
	"value" real,
	"cost_group" text,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "products_table" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"photo_url" text NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"price" real NOT NULL,
	"category" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hts_exceptions" (
	"id" serial PRIMARY KEY NOT NULL,
	"hts_code" text,
	"origin_country" text,
	"destination_country" text,
	"special_tariff_value" real,
	"cost_group" text,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "tariff_parameters" (
	"id" serial PRIMARY KEY NOT NULL,
	"origin_country" text,
	"destination_country" text,
	"value" real,
	"cost_group" text,
	"duty_dependent" boolean,
	"user" text,
	"start_date" timestamp,
	"end_date" timestamp DEFAULT '2100-01-01T00:00:00Z'
);
--> statement-breakpoint
CREATE TABLE "vendor_ports" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text,
	"vendor" text NOT NULL,
	"country" text NOT NULL,
	"port" text NOT NULL,
	"main_port" boolean
);
--> statement-breakpoint
CREATE UNIQUE INDEX "name_user_idx" ON "products_table" USING btree ("name","user_id");