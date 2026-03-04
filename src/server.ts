import { app } from "./lib/app";
import { prisma } from "./lib/prisma";

async function server() {

    try {
        await prisma.$connect();
        console.log("Database connected successfully..");

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
            console.log("========================================================== Server On =============================================================")
        });

    } catch (error) {
        console.error("Fail to start the server", error);
        await prisma.$disconnect();
        process.exit(1);
    }
}

server();