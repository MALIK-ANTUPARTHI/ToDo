import { loginService, signupService } from "@services/authServices";
import type { Signup } from "@utilities/interfaces";
import { ResponseStatus } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";

export const signupController = async (
    request: FastifyRequest<{ Body: Signup }>,
    reply: FastifyReply,
) => {
    const { userName, phoneNumber, password } = request.body;
    try {
        const token = await signupService(userName!, phoneNumber, password, request.server);
        if (!token) {
            return reply.status(400).send({
                status: ResponseStatus.FAILED,
                message: "User with same PHONE NUMBER exists",
                data: {},
            });
        }
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully added a User",
            data: { token: token },
        });
    } catch (error) {
        console.log("Error in signupController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const loginController = async (
    request: FastifyRequest<{ Body: Signup }>,
    reply: FastifyReply,
) => {
    const { phoneNumber, password } = request.body;
    try {
        const token = await loginService(phoneNumber, password, request.server);
        if (token === -1) {
            return reply.status(404).send({
                status: ResponseStatus.FAILED,
                message: "Phone Number not exists",
                data: {},
            });
        }

        if (token === -2) {
            return reply.status(400).send({
                status: ResponseStatus.FAILED,
                message: "Incorrect Password",
                data: {},
            });
        }

        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully added a User",
            data: { token: token },
        });
    } catch (error) {
        console.log("Error in loginController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};
