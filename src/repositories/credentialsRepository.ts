import { Credentials } from "@entities/Credentials";
import type { User } from "@entities/User";
import { AppDataSource } from "db";

const credentialsRepository = AppDataSource.getRepository(Credentials);

export const signup = async (phoneNumber: string, password: string, user: User) => {
    try {
        const credentials = credentialsRepository.create({ phoneNumber, password, user });
        return await credentialsRepository.save(credentials);
    } catch (error) {
        console.log("Error in signup db operation");
        throw error;
    }
};

// export const findUserByPhone = async (phoneNumber: string) => {
//     try {
//         return await credentialsRepository.exists({ where: { phoneNumber } });
//     } catch (error) {
//         console.log("Error in findUserByPhone db operation");
//         throw error;
//     }
// };

export const getUserByPhone = async (phoneNumber: string) => {
    try {
        return await credentialsRepository.findOne({
            where: { phoneNumber },
            relations: ["user"],
        });
    } catch (error) {
        console.log("Error in getUserByPhone db operation");
        throw error;
    }
};
