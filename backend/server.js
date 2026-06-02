import express from "express";
import cors from "cors";
import MockVertexAI from "./MockVertexAI.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const vertexAI = new MockVertexAI();

// TODO for Candidate: Connect the MockVertexAI stream to the frontend.
// You need to:
// 1. Start the stream when the frontend asks
// 2. Handle the 300ms emit vs 800ms analysis bottleneck
// 3. Return results (and dropped frame counts) to the frontend
// 4. Stop cleanly when requested

// Example placeholder route — remove or replace:
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
