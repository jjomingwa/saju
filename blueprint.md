# Project Blueprint: Mystical Saju (Fortune Telling)

## Overview
A modern, mystical web application that calculates and interprets a user's Saju (Four Pillars of Destiny) based on their name, birth date, and birth time. It supports both Solar and Lunar calendars.

## Features
- **User Input**: Name, Gender, Birth Date, Birth Time, Calendar Type (Solar/Lunar).
- **Saju Calculation**: Accurate calculation of the Four Pillars (Year, Month, Day, Hour) using the Sexagenary cycle (Gan-Zhi).
- **Interpretation**:
  - Displays the 8 characters (Palja).
  - Analyzes the Five Elements (Wood, Fire, Earth, Metal, Water) distribution.
  - Provides a detailed personality and fortune reading based on the Day Master (Il-Gan).
- **Visuals**: Dark, cosmic theme with smooth animations and responsive design.

## Architecture
- **Frontend**: Vanilla HTML, CSS, JavaScript.
- **Library**: `lunar-javascript` (via CDN) for accurate calendar conversion and Saju calculation.

## Current Task: Initial Implementation
1.  **Setup**: Include `lunar-javascript` from CDN.
2.  **UI**: Build the input form and result display container in `index.html`.
3.  **Styling**: Apply a deep purple/gold theme with CSS variables in `style.css`.
4.  **Logic**: Implement the Saju calculation and interpretation logic in `main.js`.
