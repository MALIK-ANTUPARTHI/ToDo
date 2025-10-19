import type { FastifyInstance } from "fastify";
import { authenticate } from "@middlewares/jwtVerification";
import {
    addAttachmentSchema,
    deleteSelectedAttachmentsSchema,
    getAllAttachmentsSchema,
} from "@schemas/attachmentSchemas";
import {
    addAttachmentController,
    deleteSelectedAttachmentsController,
    getAllAttachmentsController,
} from "@controllers/attachmentController";

export const attachmentRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    //console.log("hello")
    fastify.post(
        "/task/:taskId/attachment",
        { schema: addAttachmentSchema },
        addAttachmentController,
    );

    fastify.get(
        "/task/:taskId/attachments",
        { schema: getAllAttachmentsSchema },
        getAllAttachmentsController,
    );

    fastify.delete(
        "/attachments",
        { schema: deleteSelectedAttachmentsSchema },
        deleteSelectedAttachmentsController,
    );
};
