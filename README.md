# Protocol & Task Management Ledger

A modern, responsive task tracking, protocol management, and team collaboration platform.

## Features

- **Dashboard & Ledger:** Real-time visibility into project statuses, system timelines, and team activity via a global ledger.
- **Task & Protocol Management:** Create, track, and organize tasks and internal protocols effectively.
- **Team & Delegate Governance:** Assign team members, authorize new delegates, and revoke access seamlessly.
- **Invoices & Billing:** View invoices, verify payment nodes, and switch billing plans.
- **Notifications & Synchronization:** Real-time Firestore synchronization for all entities (tasks, notifications, activities).
- **Dark/Light Theme Engine:** Automated theme preference syncing tied to user profiles.

## Tech Stack

- **Frontend Framework:** React 18 with Vite
- **Routing:** React Router v6
- **Styling:** Tailwind CSS (featuring custom `glacial` themes and glassmorphic elements)
- **Animations:** Framer Motion (for smooth list updates and page transitions)
- **Backend & Database:** Firebase (Authentication and Firestore real-time updates)

## Project Structure

- `src/components/` - Reusable UI widgets and layout wrappers (e.g., `AppLayout`, `ProtectedRoute`).
- `src/context/` - Global state management utilizing React Context and Firebase listeners (`StoreContext`).
- `src/pages/` - Core routing views and screens:
  - `auth/` - Authentication and login handling
  - `dashboard/` - Main analytics, metrics, and activity ledger
  - `tasks/` - Protocol and task boards
  - `onboarding/` - Initial setup flow
- `src/types.ts` - TypeScript interfaces for models (`User`, `Task`, `Activity`, `Invoice`, `AppNotification`, etc.)

## Development setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables (if required for Firebase connections):
   ```bash
   cp .env.example .env
   ```
   *(Ensure your Firebase config is loaded via `firebase-applet-config.json` or `.env` file)*

3. Start the development server:
   ```bash
   npm run dev
   ```

## Design System

The application uses a custom tailored design system built on top of Tailwind CSS, utilizing distinctive typography, custom spacing, `glass-card` styling for depth, and specific custom palettes (e.g., `glacial` grays/blues) to maintain a cohesive, "tech-forward" visual identity across both light and dark modes.
