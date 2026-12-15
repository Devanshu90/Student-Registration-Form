
import "dotenv/config";

import express from "express";
import cors from "cors";

import studentRoutes from "./routes/studentRoutes.js";
import { errorMiddleware, AppError } from "./middlewares/errorMiddleware.js";

const app = express();

const PORT = Number(process.env.PORT) || 5000;

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Registration API is running"
    });
});

// Student Routes
app.use("/api/students", studentRoutes);

// Handle Unknown Routes
app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
});

// Centralized Error Handler
app.use(errorMiddleware);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
