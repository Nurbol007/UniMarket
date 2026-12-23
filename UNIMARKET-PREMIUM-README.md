# UniMarket Premium — Student Marketplace

**Student:** Pernekhan Nurbol · Satbayev University  
**Course:** Web Application Development

## Problem and objective
Students need affordable campus essentials and a convenient way to sell unused items. UniMarket is a student-to-student listing marketplace for Almaty. Users can browse, search and filter listings, save favorites, publish/edit/delete their own listings, mark an item sold and optionally publish contact information. No payment processing or university identity verification is implemented.

## Apply update (Windows PowerShell)

This package is an **update**, not a standalone project. It expects the React/Vite client, Express server, existing auth controller/routes, Neon PostgreSQL and existing `server/.env` from our earlier setup.

1. Stop both existing dev servers with Ctrl+C. Extract the ZIP to a new folder, e.g. Downloads.
2. Open PowerShell in the extracted `UniMarket-Premium` folder. Run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Apply-Update.ps1
   ```
   For a non-default project folder, add `-ProjectPath "C:\path\to\UniMarket"`. This updates selected source files and creates a dated backup **outside** the project. It doesn't copy or change secrets, dependencies, or the original database.
3. Backend terminal:
   ```powershell
   cd "$HOME\Desktop\UniMarket\server"
   npm run dev
   ```
   The server adds one optional `contact` column to the products table if absent; no records are deleted. Verify http://localhost:3000/api/health .
4. Frontend terminal:
   ```powershell
   cd "$HOME\Desktop\UniMarket\client"
   npm install react-router-dom lucide-react
   npm run dev
   ```
   Existing client .env should contain `VITE_API_URL=http://localhost:3000/api`. Open the URL Vite displays (normally http://localhost:5173). Production build: `npm run build`.
5. If you deliberately want an administrator for defense, run the following in the server directory with **your own registered account**:
   ```powershell
   node scripts/promote-admin.js your-email@example.com
   ```
   Sign out and sign in again; Admin appears in navigation. Do not grant this role to strangers.

## Architecture
```text
React + Vite (BrowserRouter, components, Auth/Favorites context)
  | HTTP JSON + Bearer JWT (fetch)
Express server (routes, controllers, JWT middleware)
  | parameterized SQL (pg Pool)
Neon PostgreSQL
  users (1) ---- (N) products
  users (1) ---- (N) favorites (N) ---- (1) products
```

Existing tables are kept. The products table gets optional VARCHAR(250) contact via an additive SQL migration. The favorites unique constraint prevents duplicate saves; deleting a product cascades to favorites. The signed-in user's current role is checked against the database.

## API
| Method | Endpoint | Access |
|---|---|---|
| GET | /api/health | Public |
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | JWT |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST | /api/products | JWT |
| PUT | /api/products/:id | Owner or admin |
| DELETE | /api/products/:id | Owner or admin |
| GET | /api/favorites | JWT, current user's saves |
| POST | /api/favorites/:id | JWT |
| DELETE | /api/favorites/:id | JWT |
| GET | /api/admin/users | Administrator only |

Prices in Kazakhstani tenge. Demo photos are AI-generated product illustrations stored locally; actual sellers add an optional direct image URL. The contact field is optional and made public only when explicitly entered.

## Verify with Postman and browser
| Scenario | Expected outcome |
|---|---|
| Health endpoint | 200 / PostgreSQL |
| Register with new email | 201 |
| Re-register same email | 409 |
| Log in correctly / wrong password | 200 with JWT / 401 |
| Protected route with no/invalid JWT | 401 |
| Browse, filter and sort | Correct listings from API |
| Create listing with valid data | 201, visible on catalog and profile |
| Change listing price and status | 200 |
| Delete own listing | 204 |
| Modify other person's listing using ordinary account | 403 |
| Create with negative price | 400 |
| Request nonexistent listing | 404 |
| Save listing, refresh, sign in again | Saved state persists in PostgreSQL |
| Add same favorite twice | No duplicate |
| Delete listing then check saved | Deleted listing no longer appears |
| Admin list users with ordinary account | 403 |
| Admin list users with admin account | 200 without passwords/hashes |
| Browser at narrow mobile width | Responsive layout, navigation and forms work |

Use Postman Authorization -> Bearer Token for authenticated requests. Never share a token or DB credentials. Do not commit the actual .env. If secrets were previously added to Git, remove them from tracking/history and rotate them.

## Deployment
The frontend can be built using Vite and deployed to a static SPA host. This package includes a Vercel SPA fallback. Set `VITE_API_URL` to the actual deployed HTTPS backend API URL (ending in /api). On the Node backend host, set DATABASE_URL, JWT_SECRET and CORS_ORIGINS to the public frontend origin(s). The Neon database is already remote. Do not add your connection string to frontend code. Public deployment and live database verification must be performed using your own project and accounts.

## Technical limitations
- Authentication uses the existing JWT in localStorage implementation for this coursework; production systems should consider HttpOnly cookies, appropriate CSRF controls and rate limiting.
- Image URLs only, not file uploads, and users must have permission to share their images. Demo photographs are illustrative, not proof of a real product.
- No real payments, chat, delivery, student-ID verification or purchase orders.
- The original upload was empty; this update was reconstructed against the previously shared API/code and requires verification on the actual Windows project.
