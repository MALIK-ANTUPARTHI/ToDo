import type { FastifyReply } from "fastify";
import { Codes, Messages, ResponseStatus } from "./objects";

export const serverErrorReply = async (reply: FastifyReply) => {
    return reply.status(Codes.INTERNAL_SERVER_ERROR).send({
        status: ResponseStatus.FAILED,
        message: Messages.SERVER_ERROR,
        data: {},
    });
};

export const clientErrorReply = async (reply: FastifyReply, code: number, message: string) => {
    return reply.status(code).send({
        status: ResponseStatus.FAILED,
        message: [message],
        data: {},
    });
};

export const successReply = async (reply: FastifyReply, message: string, data: object) => {
    return reply.status(Codes.OK).send({
        status: ResponseStatus.SUCCESS,
        message: message,
        data: data,
    });
};
