import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import env from "./config/env.js";
import router from "./routes/index.js";
import notFound from "./middlewares/notFound.middleware.js";
import errorHandler from "./middlewares/error.middleware.js";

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

// All routes
app.use("/api/v1", router);

// Handle nonexisted routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;