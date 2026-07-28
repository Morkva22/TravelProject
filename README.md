# Travel & Hotel Booking Web Application (React.js)

A responsive frontend single-page application (SPA) for discovering destinations, searching hotels, and managing trip bookings. Built with React.js using component-driven architecture and feature-based project organization.

---

## Target Audience & Key Benefits

- **Audience:** Frontend Developers, React Engineers, Full-Stack Teams.
- **Purpose:** Serves as a client-side interface for travel and accommodation booking platforms.
- **Key Advantages:**
  - Component-based UI structure for maximum code reusability.
  - Feature-oriented directory organization isolating domain modules (Auth, Reviews, Hotel Details).
  - Modal workflows for user interactions such as feedback submission and reporting.
  - Collaborative Git workflow integration.

---

## Tech Stack & Tools

- **Core Library:** React.js (JavaScript / JSX)
- **Styling:** CSS3 / Modern Flexbox & Grid Layouts
- **Tooling & Environment:** Node.js, npm, Webpack / Create React App pipeline
- **Architecture:** Feature-Sliced / Component-Driven Design

---

## Architecture & System Design

```
TravelProject/
├── public/                 # Static assets, HTML entry template, and icons
├── src/
│   ├── assets/data/        # Local mock datasets and media assets
│   ├── auth/               # Authentication views, forms, and state handlers
│   ├── components/         # Reusable UI primitives (buttons, inputs, modals)
│   ├── features/           # Isolated feature logic (reviews, hotel search)
│   ├── screens/            # Application page views (Home, Hotel Details)
│   ├── App.js              # Application root & routing entry
│   ├── index.js            # React DOM render entry point
│   └── setupTests.js       # Testing suite environment setup
```

---

## Key Features & Implementation Details

- **Hotel Reviews & Reporting:** Interactive modal dialogs for submitting guest reviews and reporting issues.
- **Dynamic Content Rendering:** Structured rendering of destination lists and accommodation metadata.
- **Authentication Flow:** User login and registration screen components with form state tracking.

---

## Getting Started

### Prerequisites

- Node.js (v16.x or higher)
- npm or yarn package manager

### Installation & Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/maychenko/TravelProject.git](https://github.com/maychenko/TravelProject.git)
   cd TravelProject
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run Development Server:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
