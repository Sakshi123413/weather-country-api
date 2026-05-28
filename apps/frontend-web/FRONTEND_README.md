# Weather & Country Explorer - Frontend

A modern, premium Next.js 15 frontend with glassmorphism design for exploring weather forecasts and country information.

## Features

- 🎨 **Premium Glassmorphism UI** - Dark gradients, neon glows, and frosted glass effects
- 🌦️ **Weather Forecast** - Real-time weather data for any city worldwide
- 🌍 **Country Explorer** - Detailed country information including flags, population, languages, and more
- ⚡ **Smooth Animations** - Framer Motion powered transitions and interactions
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🔄 **Loading & Error States** - Beautiful loading spinners and clear error messages
- 🎯 **Exact Match Validation** - Only returns data for valid, exact matches

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client for API calls
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:8080`

### Installation

```bash
cd apps/frontend-web
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Or using Nx from the root:

```bash
nx dev frontend-web
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
apps/frontend-web/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main homepage
│   └── globals.css         # Global styles & Tailwind config
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── WeatherCard.tsx     # Weather search & display card
│   ├── CountryCard.tsx     # Country search & display card
│   ├── SearchBar.tsx       # Reusable search input
│   ├── WeatherDetails.tsx  # Weather data display
│   ├── CountryDetails.tsx  # Country data display
│   ├── LoadingSpinner.tsx  # Loading animation
│   └── Footer.tsx          # Footer component
├── lib/
│   └── api.ts              # API service layer
├── public/                 # Static assets
└── package.json
```

## API Integration

The frontend connects to the Spring Boot backend APIs:

- **Weather API**: `http://localhost:8080/api/weather?city={city}`
- **Country API**: `http://localhost:8080/api/country/{name}`

All API calls are managed through the service layer in `lib/api.ts`.

## Design Features

### Glassmorphism Effects
- Frosted glass cards with `backdrop-blur`
- Semi-transparent backgrounds
- Subtle borders with glow effects

### Color Scheme
- **Background**: Dark gradient (slate-900 → purple-900 → slate-900)
- **Primary**: Purple to blue gradients
- **Text**: White with varying opacity
- **Accents**: Color-coded icons for different data types

### Animations
- Floating flag animation for country card
- Rotating globe icon
- Staggered reveal for detail cards
- Smooth page transitions
- Hover effects on buttons

## Component Overview

### WeatherCard
- Animated cloud/sun icon
- City search with validation
- Displays: temperature, humidity, wind speed, description, coordinates
- Loading and error states

### CountryCard
- Rotating globe icon
- Country search with validation
- Displays: flag, name, capital, population, region, languages, currency, area, timezones
- Loading and error states

### SearchBar
- Glass input with icon
- Animated submit button
- Enter key support
- Disabled state during loading

## Responsive Design

- **Mobile** (< 1024px): Single column layout
- **Desktop** (≥ 1024px): Side-by-side cards

## Troubleshooting

### Backend Not Running
Make sure the Spring Boot backend is running on port 8080:
```bash
cd apps/backend-api
./gradlew bootRun
```

### CORS Issues
If you encounter CORS errors, ensure the backend allows requests from `http://localhost:3000`.

### Dependencies Not Installed
Run:
```bash
npm install
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
