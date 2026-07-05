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
* **Scaffolding & Architecture:** Used Gemini to help refactor the component architecture to clearly define the Server/Client boundary and "lift state up" from individual components into a centralised `TaskBoard.js`.
* **Commenting & Explanations:** Wrote initial plain-English comments for my functions, then asked Gemini to review them against React best practices to ensure they correctly explained concepts like immutability (`.map`, `.filter`) and the `typeof window` lazy initialization guard.
* **Tailwind Design:** Asked Gemini for standard Dark Mode Tailwind colour palettes (`slate` vs `zinc`), which I then adapted into a two-column CSS grid layout for the final UI.