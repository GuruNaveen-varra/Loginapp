CREATE TABLE "user_session" (
	"id" serial PRIMARY KEY NOT NULL,
	"customer_id" integer NOT NULL,
	"session_id" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "customers" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(50) NOT NULL,
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"email_id" varchar(250) NOT NULL,
	"password" text NOT NULL,
	"phone_number" varchar(15) NOT NULL,
	"role" "role" DEFAULT 'user',
	"created_time" timestamp DEFAULT now(),
	CONSTRAINT "customers_username_unique" UNIQUE("username"),
	CONSTRAINT "customers_email_id_unique" UNIQUE("email_id")
);
--> statement-breakpoint
ALTER TABLE "user_session" ADD CONSTRAINT "user_session_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;