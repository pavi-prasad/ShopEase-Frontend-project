# ShopEase – E-Commerce Website

A modern, responsive frontend e-commerce website built with **React**, **Vite**, and **Tailwind CSS**. The application fetches product data from **FakeStoreAPI**, manages global authentication, cart, and theme states via the **React Context API**, and persists user sessions, cart items, and theme preferences in `localStorage`.

## Tech Stack

- **React 19** – Building the user interface with functional components and hooks
- **Vite** – Development server and production build
- **Tailwind CSS 4** – Utility-first styling with Light and Dark mode support
- **Axios / Fetch API** – HTTP requests to FakeStoreAPI
- **React Router DOM** – Client-side routing and protected routes
- **React Hot Toast** – Toast notifications
- **React Icons** – Icon library

## Features

- **Local Authentication**: User registration, login, logout, and protected checkout/order routes using `localStorage`.
- **Home Page**: Responsive navbar with mobile hamburger menu, hero banner, featured products, and footer.
- **Product Listing**: Dynamic product grid fetched from FakeStoreAPI with category filtering, live case-insensitive search, and price sorting.
- **Dark Mode**: Global light/dark theme toggle persisted across sessions.
- **Shopping Cart**: Add/remove items, update quantities, view dynamic subtotals/totals, and persist cart state.
- **Dummy Checkout & Order Placement**: Delivery form validation, order summary, and dummy order generation.

## Getting Started

### Prerequisites

- Node.js (use a version supported by the installed Vite and Tailwind CSS packages)
- npm

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd e-commerce-website
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your GitHub repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed in your terminal (commonly `http://localhost:5173`).

## Screenshots

### Light Mode

#### Home Page
Displays the responsive navigation bar, hero section, and featured products grid.

![ShopEase Home Page](screenshots/Screenshot%202026-12-07%20104557.png)

#### Product Listing (Light Mode)
Displays products fetched from FakeStoreAPI with category filters, sorting options, ratings, and quick actions.

![ShopEase Products Light Mode](screenshots/Screenshot%202026-12-07%20104617.png)

#### User Login Page
Local authentication login form with validation and navigation to registration.

![ShopEase Login Page](screenshots/Screenshot%202026-12-07%20104639.png)

#### User Registration Page
Local registration form capturing name, email, password, and password confirmation.

![ShopEase Register Page](screenshots/Screenshot%202026-12-07%20104650.png)

---

### Dark Mode

#### Product Listing with Search, Filter & Sort (Dark Mode)
Full dark theme product listing showing logged-in user state, live search bar, category filters, and price sorting.

![ShopEase Products Dark Mode](screenshots/Screenshot%202026-12-07%20104737.png)

#### Shopping Cart (Dark Mode)
Displays added cart items, quantity increment/decrement controls, individual item subtotals, and the overall order summary.

![ShopEase Shopping Cart Dark Mode](screenshots/Screenshot%202026-12-07%20104751.png)

#### Checkout Page (Dark Mode)
Protected checkout route collecting customer delivery details alongside the final order summary.

![ShopEase Checkout Dark Mode](screenshots/Screenshot%202026-12-07%20104805.png)

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint |

## Project Structure

```text
e-commerce-website/
├── index.html
├── screenshots/
│   ├── Screenshot 2026-12-07 104557.png
│   ├── Screenshot 2026-12-07 104617.png
│   ├── Screenshot 2026-12-07 104639.png
│   ├── Screenshot 2026-12-07 104650.png
│   ├── Screenshot 2026-12-07 104737.png
│   ├── Screenshot 2026-12-07 104751.png
│   └── Screenshot 2026-12-07 104805.png
├── src/
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Configuration

Vite is configured with the React plugin and the Tailwind CSS Vite plugin.

If the application needs API or service credentials, keep them in environment variables. For Vite, client-side variables use the `VITE_` prefix. Never commit private credentials or secret keys to GitHub.

## Production Build

Create a production build with:

```bash
npm run build
```

The generated build is placed in the `dist/` directory.

## Author

**Pavi Prasad**
````[cite: 19]

### How to Apply & Verify
1. Paste this into `README.md` and commit/push it to `main` (or edit `README.md` directly on GitHub).
2. Return to the main `ShopEase-Frontend_project` repository page and scroll to the rendered `README` section.
3. Confirm all 7 images render visibly without broken-image icons.

<FollowUp label="Want the Git commands to commit and push this updated README.md?" query="Yes, give me the Git commands to commit and push this updated README.md to main."/>
