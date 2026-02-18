# Daymind

**Daymind** is a local-first, cross-platform productivity application designed to help you manage your day effectively. It combines task management, calendar scheduling, and focus tools into a single, unified interface.

## 🚀 Key Features

*   **Task Management**: Create, edit, and organize tasks with due dates.
*   **Eisenhower Matrix**: Prioritize tasks using the Urgent/Important matrix (Do First, Schedule, Delegate, Don't Do).
*   **Calendar**: Integrated calendar with Day, Week, and Month views.
    *   Supports **.ics** file import and export for external calendar integration.
*   **Focus Timer**: Built-in Pomodoro timer with customizable Focus, Short Break, and Long Break modes.
*   **Local-First**: All data is stored locally in your browser/device using IndexedDB (via Dexie.js) for privacy and offline access.
*   **Cross-Platform**: Available on Web, Desktop (macOS/Windows), and Mobile (iOS/Android).

## 🛠️ Technology Stack

*   **Frontend**: React, TypeScript, Vite
*   **Styling**: TailwindCSS
*   **State Management**: Zustand
*   **Database**: Dexie.js (IndexedDB wrapper)
*   **Calendar UI**: `react-big-calendar`
*   **Desktop**: Electron
*   **Mobile**: Capacitor

## 💻 Development

### Prerequisites

*   Node.js (v18+)
*   npm

### Web Development

Run the development server for the web version:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Desktop (Electron)

Run the desktop application in development mode with hot-reload:

```bash
npm run electron:dev
```

Build for production (macOS/Windows/Linux):

```bash
npm run electron:build
```

### Mobile (Capacitor)

Sync the web build with native projects:

```bash
npm run build
npx cap sync
```

To run on iOS (requires Xcode):

```bash
npx cap open ios
```

To run on Android (requires Android Studio):

```bash
npx cap open android
```

## 📦 Building

To build the web application for production:

```bash
npm run build
```

The output will be in the `dist` directory.
