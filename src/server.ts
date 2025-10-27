import "reflect-metadata";
import Fastify, { type FastifyError, type FastifyReply } from "fastify";
import multipart from "@fastify/multipart";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import fastifyCors from "@fastify/cors";
import dotenv from "dotenv";
import jwt from "@fastify/jwt";
import { AppDataSource } from "./db";
import { taskRoutes } from "@routes/taskRoutes";
import { userRoutes } from "@routes/userRoutes";
import { authRoutes } from "@routes/authRoutes";
import { ResponseStatus } from "@utilities/objects";
import ajvErrors from "ajv-errors";
import { attachmentRoutes } from "@routes/attachmentRoutes";
import { notificationRoutes } from "@routes/notificationRoutes";

dotenv.config();

const port: number = Number(process.env.PORT);

const fastify = Fastify({
    ajv: {
        customOptions: {
            removeAdditional: false,
            allErrors: true,
            strict: false,
            $data: true,
        },
        plugins: [ajvErrors],
    },
});

fastify.register(multipart, {
    limits: {
        fileSize: 500 * 1024 * 1024,
    },
});

fastify.register(jwt, {
    secret: process.env.JWT_SECRET as string,
});

fastify.register(fastifyCors, {
    origin: ["*"],
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"], // include JWT header
    credentials: true, // only if you send Authorization header
});

fastify.setErrorHandler((error: FastifyError, _, reply: FastifyReply) => {
    if (error.validation) {
        const allMessages: any[] = error.validation.map((err: any) => err.message);
        return reply.status(400).send({
            status: ResponseStatus.FAILED,
            message: allMessages,
            data: {},
        });
    }
});

fastify.register(swagger, {
    openapi: {
        info: {
            title: "ToDo APIs",
            description: "API documentation for ToDo application with Swagger",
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

fastify.register(attachmentRoutes);

fastify.register(notificationRoutes);

const start = async (): Promise<void> => {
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
