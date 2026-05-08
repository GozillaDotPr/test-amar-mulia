# ParkSmart — Car Parking Management System

React + TypeScript + Konva.js parking management frontend.

## Tech Stack

- React 18 + TypeScript
- React Router DOM v6
- Konva.js / react-konva (interactive parking map)
- TailwindCSS
- localStorage (persistence)
- Context API (state management)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Features

- **Interactive parking map** drawn with Konva.js
- **25 slots** across 3 zones (A, B, C)
- Slot status: Available 🟢 / Booked 🟡 / Occupied 🔴
- Search & filter by slot number, size, status
- Booking form with validation
- Real-time countdown timer on booking detail
- Overtime detection
- End parking session (releases slot)
- Fully persistent via localStorage

## Folder Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level pages
├── hooks/            # Custom hooks
├── context/          # ParkingContext (state)
├── types/            # TypeScript types
├── constants/        # Initial slot data
├── services/         # localStorage helpers
├── utils/            # Timer & filter utils
└── router/           # React Router setup
```
