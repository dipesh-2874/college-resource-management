import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import env from "./config/env.js";

const app = express();

// for security middleware
app.use(helmet());

// cors configuration
app.use(cors({
    origin: env.CLIENT_URL,
    credentials: true
}));

// request logging
if(env.NODE_ENV === "development"){
    app.use(morgan("dev"));
}

// request body parsing
app.use(express.json({
    limit: "1mb"
}));

app.use(express.urlencoded({
    extended: true
}));

// cookie parsing
app.use(cookieParser());

// Health check
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "College Resource Management API is running",
        environment: env.NODE_ENV
    });
});

export default app;