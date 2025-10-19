import { Messages } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";
import { deleteUserService, getUserService, updateUserService } from "@services/userServices";
import type { JwtPayLoad, UpdateUserInterface } from "@utilities/interfaces";
import type { UserEntity } from "@entities/User";
import { serverErrorReply, successReply } from "@utilities/replies";

export const getUserController = async (
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        const user: UserEntity = await getUserService(id);
        return successReply(reply, Messages.USER_GET_SUCCESS, user);
    } catch (error: unknown) {
        console.log("Unknown Error in getUserController: ", error);
        return serverErrorReply(reply);
    }
};

export const deleteUserController = async (
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await deleteUserService(id);
        return successReply(reply, Messages.USER_DELETE_SUCCESS, {});
    } catch (error: unknown) {
        console.log("Unknown Error in deleteUserController: ", error);
        return serverErrorReply(reply);
    }
};

export const updateUserController = async (
    request: FastifyRequest<{ Body: UpdateUserInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const updates: UpdateUserInterface = request.body;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await updateUserService(id, updates);
        return successReply(reply, Messages.USER_UPDATE_SUCCESS, {});
    } catch (error: unknown) {
        console.log("Unknown Error in updateUserController: ", error);
        return serverErrorReply(reply);
    }
};

// export const getAllUsersController = async (request: FastifyRequest, reply: FastifyReply) => {
//     try {
//         const users = await getAllUsersService();
//         return reply.status(200).send({
//             status: ResponseStatus.SUCCESS,
//             message: "Successfully retrieved all Users",
//             data: { users },
//         });
//     } catch (error) {
//         console.log("Error in getAllUsersController: ", error);
//         return reply.status(500).send({
//             status: ResponseStatus.FAILED,
//             message: "Internal Server Error",
//             data: {},
//         });
//     }
// };
