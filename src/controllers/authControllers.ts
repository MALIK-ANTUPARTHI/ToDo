import { InvalidPasswordError, NotFoundError, PhoneNumberExist } from "@errors/customErrors";
import { loginService, signupService } from "@services/authServices";
import type { SignUp } from "@utilities/interfaces";
import { Codes, Messages } from "@utilities/objects";
import { clientErrorReply, serverErrorReply, successReply } from "@utilities/replies";
import type { FastifyReply, FastifyRequest } from "fastify";

export const signupController = async (
    request: FastifyRequest<{ Body: SignUp }>,
    reply: FastifyReply,
): Promise<void> => {
    const { userName, phoneNumber, password, confirmPassword }: SignUp = request.body;
    try {
        if (password !== confirmPassword) {
            throw new InvalidPasswordError("Passwords doesn't match");
        }

        const token: string = await signupService(userName!, phoneNumber, password, request.server);
        return successReply(reply, Messages.SIGNUP_SUCCESS, { token: token });
    } catch (error: unknown) {
        if (error instanceof PhoneNumberExist) {
            return clientErrorReply(reply, Codes.BAD_REQUEST, error.message);
        }

        if (error instanceof InvalidPasswordError) {
            return clientErrorReply(reply, Codes.BAD_REQUEST, error.message);
        }

        console.log("Unknown Error in signupController: ", error);
        return serverErrorReply(reply);
    }
};

export const loginController = async (
    request: FastifyRequest<{ Body: SignUp }>,
    reply: FastifyReply,
): Promise<void> => {
    const { phoneNumber, password }: SignUp = request.body;
    try {
        const token: string = await loginService(phoneNumber, password, request.server);
        return successReply(reply, Messages.LOGIN_SUCCESS, { token: token });
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        if (error instanceof InvalidPasswordError) {
            return clientErrorReply(reply, Codes.BAD_REQUEST, error.message);
        }

        console.log("Unknown Error in loginController: ", error);
        return serverErrorReply(reply);
    }
};
