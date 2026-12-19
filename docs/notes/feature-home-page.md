# CyWare frontend

- **Author:** Seema
- **Branch:** feature/home-page
- **Date:** 2026-12-14

## What I built
The full CyWare frontend: <list the pages/sections, e.g. Home, Scan, Awareness, Quiz, Dashboard>. It runs locally with `npm run dev`. It does not have a backend yet, so scanning and saved data are not connected to Supabase.

## Files added or changed
- src/App.tsx: the app's pages and components
- src/App.css and src/index.css: styling
- package.json and package-lock.json: added `react-router-dom` for navigating between pages

## How to run or test it
1. `npm install`
2. `npm run dev`
3. Open http://localhost:5173 and click through the pages.

## AI help used
<what AI helped with, and what was checked by running the app>

## Open questions for review
- Backend and Supabase integration remains for syncing quiz progress/scores, scan history, and dashboard data; the quiz currently stores progress and its best basic score in browser local storage.