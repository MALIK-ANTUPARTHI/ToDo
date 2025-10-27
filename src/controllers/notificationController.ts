import { addFcmTokenService } from "@services/notificationServices";
import type { AddFcmTokenBodyInterface, JwtPayLoad } from "@utilities/interfaces";
import { Messages } from "@utilities/objects";
import { serverErrorReply, successReply } from "@utilities/replies";
import type { FastifyReply, FastifyRequest } from "fastify";

export const addFcmTokenController = async (
    request: FastifyRequest<{ Body: AddFcmTokenBodyInterface }>,
    reply: FastifyReply,
) => {
    const { token }: AddFcmTokenBodyInterface = request.body;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await addFcmTokenService(token, id);
        return successReply(reply, Messages.ADD_FCM_TOKEN, {});
    } catch (error: unknown) {
        console.log("Unknown Error in addFcmTokenController: ", error);
        return serverErrorReply(reply);
    }
};
