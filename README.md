# Krishi-Seva

**AI-Powered Farming Decisions & Direct Market Access**

Krishi-Seva is a web application built to empower Indian farmers and agricultural wholesalers. It combines AI-driven crop disease detection, soil intelligence, live weather forecasts, market price tracking, government scheme information, equipment rentals, a medicine marketplace, and a direct farmer-to-wholesaler produce marketplace.

---

## Table of Contents

- [Features](#features)
  - [Landing & Navigation](#landing--navigation)
  - [Farmer Dashboard (`/farmer`)](#farmer-dashboard-farmer)
  - [Wholesaler Dashboard (`/wholesaler`)](#wholesaler-dashboard-wholesaler)
  - [AI & Backend Services](#ai--backend-services)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Supabase Edge Functions](#supabase-edge-functions)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)

---

## Features

### Landing & Navigation
- **Role Selector (`/`)**: Quick entry into either the **Farmer** or **Wholesaler** dashboard without mandatory login.
- **Multi-language Support**: Built-in internationalization (`src/i18n/translations.ts`) with a language selector and `useTranslation` hook.
- **Light / Dark Theme**: Theme switching powered by `next-themes` (`ThemeToggle`).
- **Floating Assistant Bot**: `AssistantBot` accessible across the landing page and both dashboards.

### Farmer Dashboard (`/farmer`)
Accessible via bottom navigation and quick actions:
- **Home (`DashboardHome`)**: Overview with quick stats, quick actions, and shortcuts to all tools.
- **Crop Disease Detection (`CropUpload`)**: Upload or capture crop images for AI-powered diagnosis returning disease name, severity (`low`/`medium`/`high`), confidence score, treatment steps, prevention tips, and suggested medicines (with a direct link to the Medicine Marketplace).
- **Soil Intelligence (`SoilAnalysis`, `SoilIntelligence`)**: Analyze soil via **image upload** or **NPK + pH test report input** to get moisture, pH, fertility status, nutrient efficiency, soil type/color/texture, recommended crops, Indian planting seasons (Kharif, Rabi, Zaid), improvement tips, and fertilizer/amendment recommendations.
- **Sell Produce (`SellProduce`)**: Create crop listings (crop type, quantity, unit, location, health status, price, contact phone) saved directly to Supabase (`crop_listings`) for wholesalers to browse.
- **Market Access & Prices (`MarketAccess`, `MarketPrices`)**: View market information and price trends.
- **Analytics (`Analytics`)**: Visual charts and insights powered by Recharts.
- **Medicine Marketplace (`MedicineMarketplace`)**: Browse agricultural medicines and treatments.
- **Equipment Rentals (`RentalServicesPage`, `RentalServices`)**: Browse and access farm machinery rental services (e.g., tractors).
- **Government Schemes (`GovernmentSchemesPage`, `GovernmentSchemes`)**: Explore agricultural schemes and subsidies.
- **Weather Forecast (`WeatherWidget`)**: Current weather and 5-day forecast fetched by geolocation, city search, or default location (Delhi).

### Wholesaler Dashboard (`/wholesaler`)
- **Crop Listings (`FarmerListings`)**: Browse active produce listings submitted by farmers.
- **Medicine Orders (`MedicineOrders`)**: View and manage medicine orders from farmers.

### AI & Backend Services
Powered by **Supabase** (PostgreSQL + Edge Functions):
- Vision and text AI analysis via `google/gemini-2.5-flash` through the Lovable AI gateway.
- Live weather data and 5-day forecast via the OpenWeather API.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite |
| **UI & Styling** | Tailwind CSS, shadcn-ui (Radix UI primitives), Lucide Icons, `next-themes`, `sonner` |
| **State & Routing** | React Router DOM v6, TanStack React Query, React Context (`AppContext`) |
| **Forms & Validation** | React Hook Form, Zod |
| **Data Visualization** | Recharts |
| **Backend & Database** | Supabase (PostgreSQL with Row Level Security, Deno Edge Functions) |
| **External APIs** | Lovable AI Gateway (`google/gemini-2.5-flash`), OpenWeatherMap API |

---

## Project Structure

```text
krishiseva/
├── public/                        # Static assets (favicon, placeholder, robots.txt)
├── src/
│   ├── assets/                    # Local image assets
│   ├── components/
│   │   ├── farmer/                # Farmer dashboard modules (CropUpload, SoilAnalysis,
│   │   │                          #   SellProduce, MarketPrices, MedicineMarketplace,
│   │   │                          #   RentalServicesPage, GovernmentSchemesPage,
│   │   │                          #   WeatherWidget, Analytics, etc.)
│   │   ├── wholesaler/            # Wholesaler modules (FarmerListings, MedicineOrders)
│   │   ├── ui/                    # shadcn-ui reusable components
│   │   ├── AssistantBot.tsx       # Floating AI assistant widget
│   │   ├── Header.tsx             # Top navigation bar
│   │   ├── LanguageSelector.tsx   # Language switcher
│   │   ├── RoleSelector.tsx       # Farmer / Wholesaler entry screen
│   │   └── ThemeToggle.tsx        # Light/dark mode toggle
│   ├── contexts/
│   │   └── AppContext.tsx         # Global application state
│   ├── hooks/                     # Custom hooks (useTranslation, useScrollAnimation, etc.)
│   ├── i18n/
│   │   └── translations.ts        # Translation strings
│   ├── integrations/
│   │   └── supabase/              # Supabase client & generated database types
│   ├── lib/
│   │   └── utils.ts               # Shared utility helpers
│   ├── pages/
│   │   ├── Index.tsx              # Landing page with RoleSelector
│   │   ├── FarmerDashboard.tsx    # /farmer
│   │   ├── WholesalerDashboard.tsx# /wholesaler
│   │   └── NotFound.tsx           # 404 fallback
│   ├── types/                     # TypeScript interfaces
│   ├── App.tsx                    # App providers & routes
│   └── main.tsx                   # Entry point
├── supabase/
│   ├── config.toml                # Supabase project configuration
│   ├── functions/
│   │   ├── analyze-crop/          # Crop disease detection Edge Function
│   │   ├── analyze-soil/          # Soil image / NPK analysis Edge Function
│   │   └── get-weather/           # OpenWeather current & 5-day forecast Edge Function
│   └── migrations/                # SQL migrations (crop_listings table, RLS, triggers)
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## Database Schema

### `public.crop_listings`
Stores produce listings created by farmers for the public marketplace.

| Column | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key, auto-generated |
| `farmer_name` | `TEXT` | Required |
| `farmer_phone` | `TEXT` | Optional contact number |
| `crop_type` | `TEXT` | Required, indexed |
| `quantity` | `DECIMAL` | Required |
| `unit` | `TEXT` | Default: `'Kilograms'` |
| `location` | `TEXT` | Required |
| `health_status` | `TEXT` | Default: `'healthy'` |
| `price_per_unit` | `DECIMAL` | Optional |
| `is_active` | `BOOLEAN` | Default: `true`, indexed with `created_at` |
| `created_at` | `TIMESTAMPTZ` | Default: `now()` |
| `updated_at` | `TIMESTAMPTZ` | Auto-updated via trigger |

Row Level Security (RLS) is enabled with public policies for viewing active listings, creating listings, and updating listings without authentication.

---

## Supabase Edge Functions

| Function | Input | Description |
|---|---|---|
| `analyze-crop` | `{ imageBase64 }` | Sends the crop image to `google/gemini-2.5-flash` and returns structured JSON with disease name, severity, confidence, treatment steps, prevention tips, and medicine suggestions for India. |
| `analyze-soil` | `{ imageBase64 }` or `{ nutrients: { nitrogen, phosphorus, potassium, ph } }` | Analyzes soil visually or from NPK/pH report values and returns moisture, pH, fertility, efficiency, soil type/color/texture, recommended crops, planting seasons (Kharif/Rabi/Zaid), tips, and fertilizers. |
| `get-weather` | `{ lat, lon }` or `{ city }` (defaults to `Delhi,IN`) | Fetches current weather and a 5-day noon forecast from OpenWeatherMap in metric units. |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` (or `bun`)
- A [Supabase](https://supabase.com/) project (for database and Edge Functions)

### Installation

```sh
# 1. Clone the repository
git clone <YOUR_GIT_URL>

# 2. Navigate to the project directory
cd krishiseva

# 3. Install dependencies
npm install
```

### Environment Variables

Frontend (`.env`):
- `VITE_SUPABASE_URL` — Your Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Your Supabase anon/public key

Supabase Edge Function secrets:
- `LOVABLE_API_KEY` — Required for `analyze-crop` and `analyze-soil`
- `OPEN_WEATHER_API_KEY` — Required for `get-weather`

### Running Locally

```sh
npm run dev
```

The app will start on the local Vite dev server with hot module replacement.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Deployment

- Build the static frontend with `npm run build` and deploy the `dist/` directory to your preferred host (e.g., Lovable, Vercel, Netlify, or Cloudflare Pages).
- Push database migrations and deploy the Edge Functions (`analyze-crop`, `analyze-soil`, `get-weather`) via the Supabase CLI, ensuring `LOVABLE_API_KEY` and `OPEN_WEATHER_API_KEY` are configured in your Supabase project secrets.
