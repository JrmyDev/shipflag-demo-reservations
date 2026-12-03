create table customers (id uuid primary key default gen_random_uuid(), user_id uuid, email text, phone text);
create table bookings (id uuid primary key default gen_random_uuid(), customer_id uuid references customers, starts_at timestamptz, amount numeric);
create table invoices (id uuid primary key default gen_random_uuid(), booking_id uuid references bookings, pdf_url text);
insert into storage.buckets (id, name, public) values ('pieces-identite', 'pieces-identite', true);
