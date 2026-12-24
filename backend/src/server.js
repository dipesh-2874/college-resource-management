import app from "./app.js";
import env from "./config/env.js";

const startServer = () => {
    app.listen(env.PORT, () => {
        console.log(
            `Server is running on http://localhost:${env.PORT}`
        );

        console.log(
            `Environment:${env.NODE_ENV}`
        );
    });
};

startServer();