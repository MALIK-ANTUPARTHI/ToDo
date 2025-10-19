import type { FastifyInstance } from "fastify";
import {
    deleteUserController,
    getUserController,
    updateUserController,
} from "@controllers/userControllers";
import { authenticate } from "@middlewares/jwtVerification";
import { deleteUserSchema, getUserSchema, updateUserSchema } from "@schemas/userSchemas";

export const userRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    fastify.get("/user", { schema: getUserSchema }, getUserController);

    fastify.delete("/user", { schema: deleteUserSchema }, deleteUserController);

    fastify.patch("/user", { schema: updateUserSchema }, updateUserController);
};
