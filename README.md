# ShopSphere — Dummy E-Commerce Demo

A small, self-contained React + TypeScript e-commerce app built to demonstrate
a clean project structure: **interfaces**, **services**, and **components**
kept in separate layers, the way you'd structure a real production app.

## Folder structure

```
ecommerce-demo/
├── index.html
├── package.json
├── tsconfig.json
└── src/
    ├── interfaces/          # TypeScript type definitions (contracts)
    │   ├── Product.ts
    │   ├── Cart.ts
    │   └── User.ts
    ├── services/             # API / business logic layer (mocked)
    │   ├── productService.ts # simulated product API (GET /products, search, etc.)
    │   ├── cartService.ts    # pure cart calculation logic
    │   └── authService.ts    # simulated login/logout (token-based)
    ├── components/            # Reusable presentational components
    │   ├── Header.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductList.tsx
    │   ├── CartDrawer.tsx
    │   └── Footer.tsx
    ├── pages/
    │   └── Home.tsx           # Composes services + components together
    ├── styles/
    │   └── App.css
    ├── App.tsx
    └── index.tsx
```

## Why it's structured this way

- **`interfaces/`** — defines the shape of data (`Product`, `Cart`, `User`)
  independently of how it's fetched or displayed. Any service or component
  that touches this data imports from here, so there's a single source of
  truth for the data contract — the same idea as using DRF serializers on
  the Django side.
- **`services/`** — contains all "backend-facing" logic. Right now these
  return mock data with an artificial delay (`setTimeout`) to simulate a real
  network call. To connect this to a real Django REST API, you'd only need
  to change the internals of these functions (e.g. swap the mock array for
  `fetch("/api/products/")`) — nothing in `components/` or `pages/` would
  need to change, since they only depend on the function signatures.
- **`components/`** — purely presentational. They receive data and callback
  props; they don't know where the data comes from or how the cart math is
  done.
- **`pages/Home.tsx`** — the composition layer. This is where services get
  called and their results are wired into component props via `useState` /
  `useEffect`.

## Running it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

## Notes

- All data is mocked in `productService.ts` — no real backend is required.
- `authService.ts` accepts `demo@example.com` / `password123` as valid mock
  credentials, for demonstrating a login flow if you extend the UI with one.
- Swap any service's internals for real `fetch`/`axios` calls to Django
  endpoints without touching the UI layer — that's the main point of this
  structure.
