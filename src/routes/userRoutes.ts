import type { FastifyInstance } from "fastify";
import { deleteUserController, getUserController } from "@controllers/userControllers";
import { authenticate } from "@middlewares/jwtVerification";

export const userRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    fastify.get("/user", getUserController);

    fastify.delete("/user", deleteUserController);
};
