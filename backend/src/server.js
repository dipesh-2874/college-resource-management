import app from "./app.js";
import env from "./config/env.js";
import prisma from "./config/prisma.js";

const startServer = async () => {
    try {
        await prisma.$connect();

        console.log("PostgreSQL connected successfully");

        app.listen(env.PORT, () => {
            console.log(
                `Server is running on http://localhost:${env.PORT}`
            );

            console.log(
                `Environment: ${env.NODE_ENV}`
            );
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);

        await prisma.$disconnect();

        process.exit(1);
    }
};

startServer();