import { getUserByPhone, signup } from "@repositories/credentialsRepository";
import { addUser } from "@repositories/userRepository";
import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";

export const signupService = async (
    userName: string,
    phoneNumber: string,
    password: string,
    server: FastifyInstance,
) => {
    try {
        const isExist = await getUserByPhone(phoneNumber);
        if (isExist) {
            return false;
        }
        const user = await addUser(userName);

        const hashedPassword = await bcrypt.hash(password, 10);

        const credentials = await signup(phoneNumber, hashedPassword, user);

        const token = server.jwt.sign(
            {
                id: credentials.user.id,
                userName: credentials.user.userName,
                phoneNumber: credentials.phoneNumber,
            },
            {
                expiresIn: "1h",
            },
        );
        return token;
    } catch (error) {
        console.log("Error in signupService");
        throw error;
    }
};

export const loginService = async (
    phoneNumber: string,
    password: string,
    server: FastifyInstance,
) => {
    try {
        const credentials = await getUserByPhone(phoneNumber);
        if (!credentials) {
            return -1;
        }
        //console.log(credentials)
        const isValid = await bcrypt.compare(password, credentials.password);
        if (!isValid) {
            return -2;
        }

        const token = server.jwt.sign(
            {
                id: credentials.user.id,
                userName: credentials.user.userName,
                phoneNumber: credentials.phoneNumber,
            },
            {
                expiresIn: "1h",
            },
        );
        return token;
    } catch (error) {
        console.log("Error in signupService");
        throw error;
    }
};
