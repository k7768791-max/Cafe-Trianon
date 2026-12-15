# Café Trianon — French salon de thé (demo project)

A French-style café website for **Café Trianon** (Bahrain). It is built with React, Vite, Tailwind CSS, Framer Motion and Firebase.

## Features

**Customer site**
- **Home:** parallax hero with a Ken Burns zoom, animated title, category showcase, signature dishes, our story, reviews and a booking prompt.
- **Menu:**
  - Animated category tabs: Breakfast, Sandwiches, Cakes, Desserts, Coffee.
  - Shows only items marked as available.
  - Each card has a photo, title, description and a **BHD price** (3 decimals).
  - Two ways to add: **Add to bag** (opens the bag) or quick **+**.
  - A quantity stepper on each card, search across the whole menu, and sorting by price or name.
- **Bag drawer:** glass slide-over with quantity controls and the subtotal.
- **Checkout:**
  - Choose dine-in, pickup or delivery (BHD 0.500 delivery fee).
  - Shows the VAT-inclusive breakdown.
  - Places the order in Firestore.
- **My orders:** live order status tracker, plus your table bookings.
- **Reservations:** date, time slots, guest stepper and occasion.
- **Contact:** form saved to Firestore, plus a map.
- **About:** our story, timeline and gallery.
- **Login and signup:**
  - Full-screen photo background with blur and animated light blobs.
  - Frosted-glass card with a 3D tilt and floating-label inputs.
  - Password strength meter, show/hide password, forgot password, remember me and Google sign-in.

**Admin dashboard (`/admin`)**
- **Dashboard:** animated stat counters, revenue for the last 7 days, best sellers and recent orders.
- **Menu:**
  - Full CRUD in a glass modal.
  - Image upload works on the free **Spark plan**: the photo is resized and compressed in the browser, then saved as a text (base64 data-URL) value on the menu item in Firestore. No Firebase Storage needed.
  - You can also type a path such as `/images/menu/cakes/opera.jpg` for a file you put in `public/images/menu`, or paste any image URL.
  - Availability and signature toggles.
  - Filter by category, search, sort (newest, name, price, category, by column header), and a table or grid view.
  - One-click **Seed / Sync demo menu** (49 items). On an existing menu it adds any missing demo items and replaces old demo photos. Items you created or edited are kept.
- **Orders:**
  - Real-time list with a toast when a new order arrives.
  - Status filters with counts, sort by date or total, search, and expandable details.
  - Status flow: pending → preparing → ready → completed / cancelled.
- **Reservations:** confirm or decline, filter and sort.
- **Messages:** contact form inbox.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

### Demo mode vs Firebase
- If `.env` has **no** Firebase keys, the site runs in **demo mode**. All data is kept in the browser's localStorage, and the demo admin is `admin@cafetrianon.bh` / `admin123`.
- If `.env` **has** keys (copy them from `.env.example`), everything goes to Firebase.

## Firebase setup (one-time)

1. In the [Firebase console](https://console.firebase.google.com), open the project.
2. Go to **Authentication → Sign-in method** and enable **Email/Password** and **Google**.
3. Go to **Firestore Database** and create the database (production mode).
4. **Rules:** paste `firestore.rules` into *Firestore → Rules* and publish. Or use the CLI:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add          # pick your project
   firebase deploy --only firestore:rules
   ```
   Firebase **Storage is not used**, so everything works on the free Spark plan.
5. **Make yourself admin:**
   1. Sign up on the website.
   2. In the console, open **Firestore → users → (your uid)** and change `role` from `customer` to `admin`. It takes effect immediately.
6. Open `/admin/menu` and click **Seed demo menu** (or **Sync demo menu** if you already seeded the older version) to load all 49 menu items.

Optional hosting: `npm run build && firebase deploy --only hosting`.

## Data model (Firestore)

| Collection     | Fields |
|----------------|--------|
| `menuItems`    | name, description, price (BHD number), category, imageUrl, available, featured, createdAt |
| `orders`       | userId, userEmail, customerName, phone, type, address, table, pickupTime, notes, payment, items[], subtotal, deliveryFee, total, status, createdAt |
| `users/{uid}`  | name, email, role (`customer` \| `admin`), createdAt |
| `reservations` | name, email, phone, date, time, guests, occasion, requests, userId, status, createdAt |
| `messages`     | name, email, subject, message, createdAt |

## Project structure

```
src/
  firebase/config.js        Firebase init (reads VITE_FIREBASE_* from .env)
  services/                 api.js picks firebaseApi.js or localApi.js (demo mode)
  context/                  Auth, Cart (bag), Menu providers
  components/               Navbar, Footer, MenuCard, CartDrawer, Modal, Ornaments (SVG art), Motion helpers…
  pages/                    Home, Menu, About, Reservations, Contact, AuthPage, Checkout, MyOrders, NotFound
  pages/admin/              AdminLayout, Dashboard, MenuManager, Orders, AdminReservations, Messages
  data/menuData.js          categories + seed menu
  utils/currency.js         BHD formatting (Intl, 3 decimals)
public/images/menu/         café photos (from /assets) + SVG cake illustrations
```

## Images
- Café photos from `assets/` were copied into `public/images/menu/<category>/` with clean file names. The two duplicate breakfast photos were left out.
- Extra dishes, including every Cakes item, use real food photos from [Unsplash](https://unsplash.com/license) (free to use). They are saved locally in `public/images/menu/`, so nothing loads from outside sites.
- Any image that fails to load falls back to a branded placeholder.
