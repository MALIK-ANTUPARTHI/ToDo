import { loginController, signupController } from "@controllers/authControllers";
import { loginSchema, signupSchema } from "@schemas/authSchemas";
import type { FastifyInstance } from "fastify";

export const authRoutes = (fastify: FastifyInstance): void => {
    fastify.post("/signup", { schema: signupSchema }, signupController);

    fastify.post("/login", { schema: loginSchema }, loginController);
};
