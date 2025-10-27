import type { MultipartFile } from "@fastify/multipart";
import {
    addAttachmentService,
    deleteSelectedAttachmentsService,
    getAllAttachmentUrlService,
} from "@services/attachmentServices";
import { sendUserNotification } from "@services/notificationServices";
import type {
    AttachmentBodyArrayInterface,
    JwtPayLoad,
    MainTaskParamsInterface,
} from "@utilities/interfaces";
import { Messages } from "@utilities/objects";
import { serverErrorReply, successReply } from "@utilities/replies";
import type { FastifyReply, FastifyRequest } from "fastify";

export const addAttachmentController = async (
    request: FastifyRequest<{ Params: MainTaskParamsInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: MainTaskParamsInterface = request.params;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        // const file :MultipartFile | undefined = await request.file();
        // if (!file) {
        //     return clientErrorReply(reply, Codes.BAD_REQUEST, "Some issue in file! File not uploaded")
        // }

        const files: AsyncIterableIterator<MultipartFile> = request.files();
        const uploadedFilesvsErrors = await addAttachmentService(files, taskId, id);
        await sendUserNotification(id, Messages.ATTACHMENT_ADD_SUCCESS, " ");
        return successReply(reply, Messages.ATTACHMENT_ADD_SUCCESS, uploadedFilesvsErrors);
    } catch (error: unknown) {
        // if(error instanceof Error && error.message === "request file too large"){
        //     clientErrorReply(reply, Codes.BAD_REQUEST, "File must be less than 40 mb")
        // }
        // if(error instanceof FileAlreadyExistsError){
        //     clientErrorReply(reply, Codes.BAD_REQUEST, error.message)
        // }

        console.log("Unknown Error in addAttachmentController: ", error);
        return serverErrorReply(reply);
    }
};

export const getAllAttachmentsController = async (
    request: FastifyRequest<{ Params: MainTaskParamsInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: MainTaskParamsInterface = request.params;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        const attachmentInfos = await getAllAttachmentUrlService(taskId);
        await sendUserNotification(id, Messages.ATTACHMENT_GET_SUCCESS, " ");
        return successReply(reply, Messages.ATTACHMENT_GET_SUCCESS, {
            attachmentInfos: attachmentInfos,
        });
    } catch (error: unknown) {
        console.log("Unknown Error in addAttachmentController: ", error);
        return serverErrorReply(reply);
    }
};

export const deleteSelectedAttachmentsController = async (
    request: FastifyRequest<{ Body: AttachmentBodyArrayInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { attachments }: AttachmentBodyArrayInterface = request.body;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await deleteSelectedAttachmentsService(attachments);
        await sendUserNotification(id, Messages.ATTACHMENT_DELETE_SUCCESS, " ");
        return successReply(reply, Messages.ATTACHMENT_DELETE_SUCCESS, {});
    } catch (error: unknown) {
        console.log("UnknownError in deleteSelectedAttachmentsController: ", error);
        return serverErrorReply(reply);
    }
};
