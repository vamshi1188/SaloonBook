-- Create users table
CREATE TABLE IF NOT EXISTS "users" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "phone_number" varchar(15) NOT NULL UNIQUE,
  "name" text NOT NULL,
  "location" text,
  "created_at" timestamp DEFAULT now() NOT NULL
);

-- Create services table
CREATE TABLE IF NOT EXISTS "services" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "type" varchar(50) NOT NULL,
  "description" text,
  "icon_url" text
);

-- Create styles table
CREATE TABLE IF NOT EXISTS "styles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "service_id" uuid NOT NULL REFERENCES "services"("id"),
  "name" text NOT NULL,
  "description" text,
  "price" integer NOT NULL,
  "image_url" text
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS "bookings" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "booking_id" varchar(50) NOT NULL UNIQUE,
  "user_id" uuid NOT NULL REFERENCES "users"("id"),
  "total_amount" integer NOT NULL,
  "payment_status" varchar(50) NOT NULL DEFAULT 'pending',
  "payment_method" varchar(50),
  "created_at" timestamp DEFAULT now() NOT NULL
);

-- Create booking_items table
CREATE TABLE IF NOT EXISTS "booking_items" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "booking_id" uuid NOT NULL REFERENCES "bookings"("id"),
  "style_id" uuid NOT NULL REFERENCES "styles"("id"),
  "price" integer NOT NULL
);

-- Create verification_codes table
CREATE TABLE IF NOT EXISTS "verification_codes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "phone_number" varchar(15) NOT NULL,
  "code" varchar(6) NOT NULL,
  "expires_at" timestamp NOT NULL,
  "verified" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);
