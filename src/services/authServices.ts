import { findUserByPhone, getUserByPhone, signup } from "@repositories/credentialsRepository";
import { addUser } from "@repositories/userRepository";
import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";
import { InvalidPasswordError, NotFoundError, PhoneNumberExist } from "@errors/customErrors";
import type { CredentialsEntity } from "@entities/Credentials";
import type { UserEntity } from "@entities/User";
import { JWT_Constants } from "@utilities/objects";

export const signupService = async (
    userName: string,
    phoneNumber: string,
    password: string,
    server: FastifyInstance,
): Promise<string> => {
    try {
        const isExist: boolean = await findUserByPhone(phoneNumber);
        if (isExist) {
            throw new PhoneNumberExist("Phone Number already exists");
        }

        const user: UserEntity = await addUser(userName);

        const hashedPassword: string = await bcrypt.hash(password, 10);

        const credentials: CredentialsEntity = await signup(phoneNumber, hashedPassword, user);

        const token: string = server.jwt.sign(
            {
                id: credentials.user.id,
                userName: credentials.user.userName,
                phoneNumber: credentials.phoneNumber,
            },
            {
                expiresIn: JWT_Constants.EXPIRES_IN,
            },
        );
        return token;
    } catch (error: unknown) {
        console.log("Error in signupService");
        throw error;
    }
};

export const loginService = async (
    phoneNumber: string,
    password: string,
    server: FastifyInstance,
): Promise<string> => {
    try {
        const credentials: CredentialsEntity | null = await getUserByPhone(phoneNumber);
        if (credentials === null) {
            throw new NotFoundError("Phone Number Not Found");
        }

        //console.log(credentials)
        const isValid: boolean = await bcrypt.compare(password, credentials.password);
        if (!isValid) {
            throw new InvalidPasswordError("Incorrect Password");
        }

        const token: string = server.jwt.sign(
            {
                id: credentials.user.id,
                userName: credentials.user.userName,
                phoneNumber: credentials.phoneNumber,
            },
            {
                expiresIn: JWT_Constants.EXPIRES_IN,
            },
        );
        return token;
    } catch (error: unknown) {
        console.log("Error in signupService");
        throw error;
    }
};
