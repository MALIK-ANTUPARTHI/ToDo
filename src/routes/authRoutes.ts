import { loginController, signupController } from "@controllers/authControllers";
import type { FastifyInstance } from "fastify";

export const authRoutes = (fastify: FastifyInstance) => {
    fastify.post("/signup", signupController);

    fastify.post("/login", loginController);
};
