# Live Video Search — Technical Interview Starter

## Overview
Connect a React frontend to an Express backend to perform real-time AI video analysis.

**The Bottleneck:**
The video stream emits frames every **300ms**, but the AI analysis takes **800ms**. You must implement a "frame-dropping" strategy so the system stays synced and doesn't crash.

## The Search Bar
- **Input:** The user enters a search query (e.g., "detect person").
- **Logic:** This query is passed to the AI analysis function. If the AI finds a match for that query in a frame, the frontend displays that matching timestamp.
- **Mocking:** The AI logic is currently simulated (random 20% match rate), but you must wire the query through the system as if it were real.

## Requirements
- **Backend:** Surface a stream (WebSocket/SSE) that handles the 300ms vs 800ms bottleneck. Track **dropped frames**.
- **Frontend:** Connect to the stream, display matching timestamps, and show the dropped frame count.
- **Cleanup:** All connections and intervals must shut down cleanly when the "Stop" button is clicked.

## Getting Started

### 1. Install & run the backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on http://localhost:3001

### 2. Install & run the frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173

## Rules
- AI tools are allowed.
- Do not change the `MockVertexAI` class logic.
- Ensure no memory leaks on stop.
