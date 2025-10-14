import { findUserByPhone, getUserByPhone, signup } from "@repositories/credentialsRepository";
import { addUser } from "@repositories/userRepository";

export const signupService = async (userName: string, phoneNumber: string, password: string) => {
    try {
        const isExist = await findUserByPhone(phoneNumber);
        if (isExist) {
            return false;
        }
        const user = await addUser(userName);
        const credentials = await signup(phoneNumber, password, user);
        return credentials;
    } catch (error) {
        console.log("Error in signupService");
        throw error;
    }
};

export const loginService = async (phoneNumber: string, password: string) => {
    try {
        const isExist = await findUserByPhone(phoneNumber);
        if (!isExist) {
            return -1;
        }
        const credentials = await getUserByPhone(phoneNumber);
        //console.log(credentials)
        if (credentials?.password !== password) {
            return -2;
        }
        return credentials;
    } catch (error) {
        console.log("Error in signupService");
        throw error;
    }
};
