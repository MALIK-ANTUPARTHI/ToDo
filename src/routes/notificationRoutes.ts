import { addFcmTokenController } from "@controllers/notificationController";
import { authenticate } from "@middlewares/jwtVerification";
import { addFcmTokenSchema } from "@schemas/notificationSchemas";
import type { FastifyInstance } from "fastify";

export const notificationRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    fastify.post("/fcm-token", { schema: addFcmTokenSchema }, addFcmTokenController);
};
