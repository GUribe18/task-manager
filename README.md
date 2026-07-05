# Next.js Task Manager

A professional, dark-mode optimised Task Manager built with Next.js App Router, React 19, and Tailwind CSS. 

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the local development server.
4. Open `http://localhost:3000` in your browser.

## Design Decisions
* **Theme:** Dark mode using Tailwind's `slate` colour palette for a modern, low-strain developer aesthetic.
* **Layout:** Moved away from a traditional top-down list to a responsive two-column grid layout (Sidebar for stats/filters, CSS Grid for task cards).
* **Interactions:** Hover states reveal action buttons on cards to keep the UI clean, with distinct visual states for completed items.

## AI Usage Log
* **Scaffolding, Architecture & Debugging:** Used Gemini to help refactor the component architecture to clearly define the Server/Client boundary and "lift state up" from individual components into a centralized `TaskBoard.js`. It also assisted in debugging a missing-bracket syntax error and a CSS `z-index` stacking issue that caused layout overlap on mobile screens.
* **Commenting & React Concepts:** I wrote initial plain-English comments for my functions, then asked Gemini to review them against React best practices. This ensured my documentation accurately explained *why* the code works, covering core concepts like immutability (`.map`, `.filter`), the `typeof window` lazy initialization guard for SSR, and the necessity of `e.preventDefault()` in forms.
* **Tailwind Design & Layout:** Asked Gemini for standard Dark Mode Tailwind color palettes (`slate` vs `zinc`). I then combined those suggestions with Gemini's CSS Grid advice to upgrade from a standard list to a responsive, two-column layout (`grid-cols-1 lg:grid-cols-[320px_1fr]`).