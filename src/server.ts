import "reflect-metadata";
import Fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import fastifyCors from "@fastify/cors";
import dotenv from "dotenv";
import jwt from "@fastify/jwt";
import { AppDataSource } from "./db";
import { taskRoutes } from "@routes/taskRoutes";
import { userRoutes } from "@routes/userRoutes";
import { authRoutes } from "@routes/authRoutes";

dotenv.config();

const port = Number(process.env.PORT);

const fastify = Fastify({
    logger: false,
    ajv: {
        customOptions: {
            removeAdditional: false,
        },
    },
});

fastify.register(jwt, {
    secret: process.env.JWT_SECRET as string,
});

fastify.register(fastifyCors, {
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
});

fastify.register(swagger, {
    openapi: {
        info: {
            title: "To-Do APIs",
            description: "API documentation for To-Do application with Swagger",
            version: "1.0.0",
        },
    },
});

fastify.register(swaggerUI, {
    routePrefix: "/docs",
});

fastify.register(taskRoutes);

fastify.register(userRoutes);

fastify.register(authRoutes);

const start = async () => {
    try {
        await AppDataSource.initialize();
        console.log("Database connected!");

        await fastify.listen({ port: port });
        console.log(`Server running at http://localhost:${port}`);
    } catch (err) {
        if (err instanceof Error) {
            console.log("Caught error:", err.message);
        } else {
            console.log("Caught unknown error:", err);
        }
        process.exit(1);
    }
};

start();
