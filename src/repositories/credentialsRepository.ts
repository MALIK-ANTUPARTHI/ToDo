import { CredentialsEntity } from "@entities/Credentials";
import type { UserEntity } from "@entities/User";
import { AppDataSource } from "db";

export const signup = async (
    phoneNumber: string,
    password: string,
    user: UserEntity,
): Promise<CredentialsEntity> => {
    try {
        const credentialsRepository = AppDataSource.getRepository(CredentialsEntity);
        const credentials: CredentialsEntity = credentialsRepository.create({
            phoneNumber,
            password,
            user,
        });
        return await credentialsRepository.save(credentials);
    } catch (error: unknown) {
        console.log("Error in signup db operation");
        throw error;
    }
};

export const findUserByPhone = async (phoneNumber: string): Promise<boolean> => {
    try {
        const credentialsRepository = AppDataSource.getRepository(CredentialsEntity);
        return await credentialsRepository.exists({ where: { phoneNumber } });
    } catch (error: unknown) {
        console.log("Error in findUserByPhone db operation");
        throw error;
    }
};

export const getUserByPhone = async (phoneNumber: string): Promise<CredentialsEntity | null> => {
    try {
        const credentialsRepository = AppDataSource.getRepository(CredentialsEntity);
        return await credentialsRepository.findOne({
            where: { phoneNumber },
            relations: ["user"],
        });
    } catch (error: unknown) {
        console.log("Error in getUserByPhone db operation");
        throw error;
    }
};
