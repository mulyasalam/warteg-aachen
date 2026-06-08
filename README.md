# Warteg Aachen

Full-stack Next.js 14 ordering & reservation system for **Warteg Restaurant Aachen** (Alexianergraben 47, 52062 Aachen).

Customers can browse the menu in **Indonesian / German / English**, place dine-in or take-away orders, and reserve a table with a public tracking code. Staff get a dedicated admin panel with live notifications, kitchen queue management, daily / weekly / monthly revenue, and full menu CRUD with image upload.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + shadcn-style primitives, Fraunces / DM Sans / JetBrains Mono |
| Database | **Neon PostgreSQL** (serverless) |
| ORM | **Drizzle** |
| Auth | **Better Auth** (email + password, cookie sessions) |
| i18n | Custom locale context — ID / DE / EN, German default |
| Deploy target | Vercel (recommended) |

---

## 1 · Local setup

```bash
git clone https://github.com/<your-username>/warteg-aachen.git
cd warteg-aachen
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```dotenv
# Neon Postgres pooled URL (create a free project at https://console.neon.tech)
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"

# 32+ random bytes — generate with: openssl rand -base64 32
BETTER_AUTH_SECRET="…"

# Public app URL (used for cookie + redirects)
NEXT_PUBLIC_APP_URL="http://localhost:3000"
BETTER_AUTH_URL="http://localhost:3000"
```

Then create the tables and seed:

```bash
npm run db:push     # generates SQL + applies it to Neon
npm run db:seed     # inserts 23 menu items + creates admin@warteg.de / warteg123
npm run dev
```

Open <http://localhost:3000>. Admin sign-in at `/admin/login` with `admin@warteg.de` / `warteg123`.

---

## 2 · Deploy to Vercel

### a) Create the Neon project

1. Go to <https://console.neon.tech> → **New Project** (free tier).
2. Copy the **pooled** connection string from the dashboard.

### b) Push the schema once

From your local machine (or any environment with the `DATABASE_URL` available):

```bash
DATABASE_URL="postgresql://…?sslmode=require" npm run db:push
DATABASE_URL="postgresql://…?sslmode=require" BETTER_AUTH_SECRET="…" npm run db:seed
```

(You can also run these from Vercel's **Storage → Drizzle Studio** or from Vercel CLI: `vercel env pull && npm run db:push`.)

### c) Import to Vercel

1. <https://vercel.com/new> → Import this repo.
2. Framework preset: **Next.js** (auto-detected).
3. Add these **Environment Variables** for *Production + Preview*:

   | Key | Value |
   | --- | --- |
   | `DATABASE_URL` | your Neon pooled URL |
   | `BETTER_AUTH_SECRET` | 32+ random bytes (`openssl rand -base64 32`) |
   | `BETTER_AUTH_URL` | `https://<your-domain>.vercel.app` (your final domain) |
   | `NEXT_PUBLIC_APP_URL` | same as above |

4. Click **Deploy**.

After the first deploy you may need to update `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to your custom domain, then redeploy.

### d) Rotate the demo admin password

The seed inserts a demo admin (`admin@warteg.de` / `warteg123`). For production:

```bash
# Option A — override via env at seed time
SEED_ADMIN_EMAIL="me@warteg.de" SEED_ADMIN_PASSWORD="<strong-password>" npm run db:seed
```

Or sign in once with the demo creds, then change the password from the admin panel (UI TBD — for now use `npm run db:studio` → `account` table to edit the bcrypt hash).

---

## 3 · Pages

### Customer

| Path | Purpose |
| --- | --- |
| `/` | Landing — hero, rating 4.7 ★, featured menu, story, CTAs |
| `/menu` | Catalog with category tabs + floating cart |
| `/order` | Cart + checkout (Dine-in / Take-away) |
| `/order/success/[id]` | Order confirmation with code |
| `/reservation` | Reservation form |
| `/reservation/success/[id]` | Confirmation + code |
| `/reservation/track?code=…` | Customer-facing reservation status lookup |

### Admin *(hidden from public nav — direct URL only)*

| Path | Purpose |
| --- | --- |
| `/admin/login` | Email + password sign-in |
| `/admin` | KPIs + daily/weekly/monthly revenue + recent activity |
| `/admin/menu` | Full CRUD: add / edit / delete / toggle availability / featured / upload photo |
| `/admin/orders` | Kitchen queue, filter by service mode, advance status |
| `/admin/reservations` | Confirm / complete / cancel reservations |

### API

| Method | Route | Auth |
| --- | --- | --- |
| `GET` | `/api/menu` | public |
| `POST` | `/api/menu` | admin |
| `PATCH` `DELETE` | `/api/menu/[id]` | admin |
| `POST` | `/api/orders` | public |
| `GET` | `/api/orders` | admin |
| `GET` | `/api/orders/[id]` | public (by id) |
| `PATCH` | `/api/orders/[id]` | admin |
| `POST` | `/api/reservations` | public |
| `GET` | `/api/reservations` | admin |
| `GET` | `/api/reservations/[id]` | public (by id) |
| `PATCH` | `/api/reservations/[id]` | admin |
| `GET` | `/api/reservations/track/[code]` | public |
| `ALL` | `/api/auth/*` | Better Auth |

---

## 4 · Features

- **Multilingual UI** — toggle ID / DE / EN; choice persists in `localStorage`; German is the default for new visitors.
- **Social proof badge** — ★ 4.7 / 346 reviews, location, opening hours on the landing hero.
- **Dine-in vs Take-away** — separate flows, table number for dine-in, phone for take-away.
- **Customer reservation tracking** — public lookup by code; status changes by admin are visible.
- **Admin notifications** — every new order and reservation pops a toast top-right with a soft chime, only inside `/admin/*`. Polls every 8 s, dedupes via `localStorage`.
- **Revenue dashboard** — daily (with delta vs yesterday), weekly (ISO Mon start), monthly (calendar month). Cancelled orders excluded.
- **Menu editor** — three-language name + description, price, category, image (URL paste or drag-drop ≤ 1 MB → inline data URL), availability, featured.
- **Receipt safety** — order items snapshot dish name + unit price at order time, so renaming or repricing a menu later never rewrites historical receipts. Delete is blocked for menus with past orders.

---

## 5 · Scripts

```bash
npm run dev          # Next dev server
npm run build        # production build
npm run start        # serve the build
npm run lint         # eslint

npm run db:generate  # drizzle-kit generate (SQL files in ./drizzle)
npm run db:migrate   # apply generated SQL to Neon
npm run db:push      # generate + migrate in one shot
npm run db:studio    # Drizzle Studio (browse data in the browser)
npm run db:seed      # insert menu + admin user (idempotent)
```

---

## 6 · Demo credentials

| Field | Value |
| --- | --- |
| Email | `admin@warteg.de` |
| Password | `warteg123` |

**Change these before going live.**

---

## 7 · Notes

- Carts live in `localStorage` (client-only draft); only confirmed orders + reservations hit Postgres.
- Reservation status updates by the admin are immediately visible to customers via `/reservation/track?code=…`.
- Order status is admin-internal per the PRD; customers only ever see the success page.
- Broken Unsplash image URLs gracefully fall back to a themed SVG card per category — the menu always looks intentional.
- The notification chime uses Web Audio (no asset); modern browsers require one user interaction on the page before sound plays.

---

## Stack credit / license

Built with Next.js, Drizzle ORM, Better Auth, Neon, Tailwind CSS, Fraunces (Undercase Type), DM Sans (Indian Type Foundry), JetBrains Mono (JetBrains), and Lucide icons.

License: MIT.
