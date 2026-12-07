# E-Commerce Website

A frontend e-commerce website built with **React** and **Vite**. The project uses Tailwind CSS for styling and includes libraries for API requests, navigation, notifications, and icons.

## Tech Stack

- **React 19** – Building the user interface
- **Vite** – Development server and production build
- **Tailwind CSS 4** – Styling
- **Axios** – HTTP requests to APIs
- **React Router DOM** – Client-side routing
- **React Hot Toast** – Toast notifications
- **React Icons** – Icon library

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

Open the local URL printed in your terminal. Vite commonly uses `http://localhost:5173`.

## Screenshots

### Home Page

The ShopEase landing page displays the navigation menu, shopping actions, and featured products.

![ShopEase home page](screenshots/homepage.webp)

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint |

## Project Structure

The current setup uses Vite's React entry point:

```text
e-commerce-website/
├── index.html
├── src/
│   └── main.jsx
├── public/
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

Adjust this structure to match the folders and files in your completed project.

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

---

*Update this README as the application's features, API endpoints, and deployment details are completed.*
