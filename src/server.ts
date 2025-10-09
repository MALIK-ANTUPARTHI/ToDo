import Fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import fastifyCors from "@fastify/cors";
import dotenv from "dotenv";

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

const start = async () => {
    try {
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
