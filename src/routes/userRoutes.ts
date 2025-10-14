import type { FastifyInstance } from "fastify";
import {
    deleteUserController,
    getAllUsersController,
    getUserController,
} from "@controllers/userControllers";
import { authenticate } from "@middlewares/jwtVerification";

export const userRoutes = (fastify: FastifyInstance) => {
    fastify.addHook("preHandler", authenticate);

    fastify.get("/user", getUserController);

    fastify.delete("/user", deleteUserController);

    fastify.get("/users", getAllUsersController);
};
