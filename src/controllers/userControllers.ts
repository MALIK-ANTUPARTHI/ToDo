import { Messages } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";
import { deleteUserService, getUserService } from "@services/userServices";
import type { jwtPayLoad } from "@utilities/interfaces";
import type { UserEntity } from "@entities/User";
import { serverErrorReply, successReply } from "@utilities/replies";

export const getUserController = async (
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: jwtPayLoad = request.user as jwtPayLoad;
    try {
        const user: UserEntity = await getUserService(id);
        return successReply(reply, Messages.userGetSuccess, user);
    } catch (error: unknown) {
        console.log("Unknown Error in getUserController: ", error);
        return serverErrorReply(reply);
    }
};

export const deleteUserController = async (
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: jwtPayLoad = request.user as jwtPayLoad;
    try {
        await deleteUserService(id);
        return successReply(reply, Messages.userDeleteSuccess, {});
    } catch (error: unknown) {
        console.log("Unknown Error in deleteUserController: ", error);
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
