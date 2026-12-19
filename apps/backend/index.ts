import publicJobs from "./routes/publicJobs";
import express from "express";
import cors from "cors";
import multer from "multer";
import path from "node:path";

import type {
    Request,
    Response,
    NextFunction
} from "express";

import adminRouter from "./routes/admin";
import clientRouter from "./routes/client";
import userRouter from "./routes/user";
import authRouter from "./routes/auth";


const app = express();

const PORT = Number(process.env.PORT || 4000);


// ==========================================
// Middleware
// ==========================================

app.use(cors({
    origin:
        process.env.FRONTEND_URL ||
        "http://localhost:51732"
}));

app.use(express.json());


// ==========================================
// Health Check
// ==========================================

app.get("/health", (req, res) => {

    return res.status(200).json({

        success: true,

        message: "JobTrack AI backend is running",

        uptime: process.uptime(),

        timestamp: new Date().toISOString()

    });

});


// ==========================================
// API Routes
// ==========================================

app.use("/api/v1/public", publicJobs);
app.use("/api/v1/auth", authRouter);

app.use("/api/v1/admin", adminRouter);

app.use("/api/v1/client", clientRouter);

app.use("/api/v1/user", userRouter);


// ==========================================
// Unknown API Routes
// ==========================================

app.use("/api", (req, res) => {

    return res.status(404).json({

        message: "API route not found"

    });

});


// ==========================================
// Serve React Frontend
// ==========================================

if (process.env.SERVE_FRONTEND === "true") {

    const frontendPath = path.resolve(
        process.cwd(),
        "dist"
    );

    console.log("Serving React frontend");

    // Serve HTML, CSS and JavaScript files

    app.use(express.static(frontendPath));


    // React Router fallback

    app.get(/.*/, (req, res, next) => {

        if (!req.accepts("html")) {
            return next();
        }

        return res.sendFile(
            path.join(frontendPath, "index.html")
        );

    });

}


// ==========================================
// Global Error Handling
// ==========================================

app.use((
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    if (res.headersSent) {
        return next(error);
    }

    // Multer upload errors

    if (error instanceof multer.MulterError) {

        if (error.code === "LIMIT_FILE_SIZE") {

            return res.status(413).json({

                message: "Resume must not exceed 5 MB"

            });

        }

        return res.status(400).json({

            message: error.message

        });

    }


    // Invalid PDF file

    if (error.message === "only the pdf are allowed") {

        return res.status(400).json({

            message: "Only PDF files are allowed"

        });

    }


    // Internal server errors

    console.error("Server error:", error.name);

    return res.status(500).json({

        message: "Internal server error"

    });

});


// ==========================================
// Start Server
// ==========================================

app.listen(PORT, "0.0.0.0", () => {

    console.log(`Server running on port ${PORT}`);

    console.log(
        `Environment: ${process.env.NODE_ENV || "development"}`
    );

    console.log(
        `AI Provider: ${process.env.AI_PROVIDER || "ollama"}`
    );

    console.log(
        `Frontend Enabled: ${process.env.SERVE_FRONTEND === "true"}`
    );

});