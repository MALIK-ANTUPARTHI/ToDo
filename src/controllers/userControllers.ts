import { ResponseStatus } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";
import { deleteUserService, getAllUsersService, getUserService } from "@services/userServices";
import type { jwtPayLoad } from "@utilities/interfaces";

export const getUserController = async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.user as jwtPayLoad;
    try {
        const user = await getUserService(id);
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully retrieved a user",
            data: { user },
        });
    } catch (error) {
        console.log("Error in getUserController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const deleteUserController = async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.user as jwtPayLoad;
    try {
        const user = await deleteUserService(id);
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully deleted a User",
            data: { user },
        });
    } catch (error) {
        console.log("Error in deleteUserController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const getAllUsersController = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const users = await getAllUsersService();
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully retrieved all Users",
            data: { users },
        });
    } catch (error) {
        console.log("Error in getAllUsersController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};
