# Extraction Tracker

## What it does
Extraction Tracker is a React-based dashboard for exploring Steam player count trends across extraction shooter games. It visualizes peak concurrent players over time since launch and lets you compare how different titles spike, stabilize, or fall off. An integrated AI insights panel uses Claude to answer natural-language questions about retention, drop-off, and cross-game comparisons.

## Why I built it
This project is a hands-on way to learn modern React with TypeScript while building an AI-powered data experience end to end. It combines charting, state management, and LLM prompting around a focused, game-related dataset.

## Tech Stack
- React + Vite + TypeScript
- Recharts
- Tailwind CSS
- Claude API (Anthropic)

## Data Sources
- SteamCharts
- SteamDB
- Data normalized to days-since-launch for fair cross-game comparison

## Features
- Interactive multi-game player trend chart
- Per-game toggle visibility
- AI-powered natural language data analysis
- Conversation memory across chat session

## Getting Started

1. Clone the repo
   git clone https://github.com/yourusername/extraction-tracker.git

2. Install dependencies
   cd extraction-tracker
   npm install

3. Add your API key
   Create a .env file in the project root:
   VITE_ANTHROPIC_API_KEY=your_key_here

4. (Optional) Refresh player data
   cd scripts
   pip install requests
   python fetch_games.py

5. Run the app
   npm run dev

6. Open the URL printed in the terminal (typically `http://localhost:5173`) in your browser.

## What I learned

