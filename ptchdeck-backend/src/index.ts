import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import contactRouter from "./routes/contact";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true,
}));
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ptchdeck-backend" });
});

// Routes
app.use("/api/contact", contactRouter);

// Start
app.listen(PORT, () => {
  console.log(`PtchDeck backend running at http://localhost:${PORT}`);
});
