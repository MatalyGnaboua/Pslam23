-- Core public catalogue and private customer data for Psalm 23 Inspire.
create extension if not exists pgcrypto;

create type public.product_type as enum ('service', 'boutique');
create type public.order_status as enum ('received', 'in_progress', 'proof_review', 'ready', 'delivered', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  address text,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  image_url text,
  created_at timestamptz not null default now()
);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text not null default '',
  price_xof integer not null check (price_xof >= 0),
  stock integer check (stock is null or stock >= 0),
  available boolean not null default true,
  type public.product_type not null default 'boutique',
  images text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.product_options (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  values text[] not null default '{}',
  price_supplement_xof integer not null default 0 check (price_supplement_xof >= 0)
);
create table public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);
create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  session_id text unique,
  updated_at timestamptz not null default now(),
  check (user_id is not null or session_id is not null)
);
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  customization jsonb not null default '{}',
  unique (cart_id, product_id, customization)
);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  order_number bigint generated always as identity unique,
  customer_name text not null,
  email text,
  phone text not null,
  total_xof integer not null check (total_xof >= 0),
  status public.order_status not null default 'received',
  delivery_method text not null default 'pickup',
  delivery_address text,
  payment_method text,
  payment_status text not null default 'pending',
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price_xof integer not null check (unit_price_xof >= 0),
  customization jsonb not null default '{}',
  attachment_path text
);
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category_id uuid references public.categories(id) on delete set null,
  image_url text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  body text not null,
  rating smallint not null check (rating between 1 and 5),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  body text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_options enable row level security;
alter table public.favorites enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.messages enable row level security;

create policy "profiles read own or admin" on public.profiles for select to authenticated using (id = (select auth.uid()) or public.is_admin());
create policy "profiles update own or admin" on public.profiles for update to authenticated using (id = (select auth.uid()) or public.is_admin()) with check ((id = (select auth.uid()) and role = 'client') or public.is_admin());
create policy "profiles insert own" on public.profiles for insert to authenticated with check (id = (select auth.uid()) and role = 'client');
create policy "categories public read" on public.categories for select to anon, authenticated using (true);
create policy "categories admin write" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "products public read" on public.products for select to anon, authenticated using (available or public.is_admin());
create policy "products admin write" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "options public read" on public.product_options for select to anon, authenticated using (true);
create policy "options admin write" on public.product_options for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "favorites own" on public.favorites for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "carts own" on public.carts for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "cart items via own cart" on public.cart_items for all to authenticated using (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = (select auth.uid()))) with check (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = (select auth.uid())));
create policy "orders own read" on public.orders for select to authenticated using (user_id = (select auth.uid()) or public.is_admin());
create policy "orders admin manage" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "order items own read" on public.order_items for select to authenticated using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = (select auth.uid()) or public.is_admin())));
create policy "order items admin manage" on public.order_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "gallery public published" on public.gallery for select to anon, authenticated using (published or public.is_admin());
create policy "gallery admin write" on public.gallery for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "testimonials public approved" on public.testimonials for select to anon, authenticated using (approved or public.is_admin());
create policy "testimonials submit pending" on public.testimonials for insert to anon, authenticated with check (not approved);
create policy "testimonials admin manage" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "messages public submit" on public.messages for insert to anon, authenticated with check (not handled);
create policy "messages admin manage" on public.messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.categories, public.products, public.product_options, public.gallery, public.testimonials to anon, authenticated;
grant insert on public.testimonials, public.messages to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.favorites, public.carts, public.cart_items, public.orders, public.order_items to authenticated;
grant insert on public.profiles to authenticated;
grant all on public.categories, public.products, public.product_options, public.gallery, public.testimonials, public.messages, public.orders, public.order_items to authenticated;


