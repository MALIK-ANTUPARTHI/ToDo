import { UserEntity } from "@entities/User";
import type { UpdateUserInterface } from "@utilities/interfaces";
import { AppDataSource } from "db";
import type { UpdateResult } from "typeorm";

export const addUser = async (userName: string): Promise<UserEntity> => {
    try {
        const userRepository = AppDataSource.getRepository(UserEntity);
        const user: UserEntity = userRepository.create({ userName });
        return await userRepository.save(user);
    } catch (error) {
        console.log("Error in createUser db operation");
        throw error;
    }
};

export const getUser = async (id: number): Promise<UserEntity | null> => {
    try {
        const userRepository = AppDataSource.getRepository(UserEntity);
        return await userRepository.findOne({ where: { id } });
    } catch (error) {
        console.log("Error in getUser db operation");
        throw error;
    }
};

export const deleteUser = async (id: number): Promise<void> => {
    try {
        const userRepository = AppDataSource.getRepository(UserEntity);
        await userRepository.delete({ id });
    } catch (error) {
        console.log("Error in deleteUser db operation");
        throw error;
    }
};

export const updateUser = async (
    id: number,
    updates: UpdateUserInterface,
): Promise<UpdateResult> => {
    try {
        const userRepository = AppDataSource.getRepository(UserEntity);
        return await userRepository.update({ id }, updates);
    } catch (error) {
        console.log("Error in updateUser db operation");
        throw error;
    }
};

// export const getAllUsers = async () => {
//     try {
//         return await userRepository.find();
//     } catch (error) {
//         console.log("Error in getAllUsers db operation");
//         throw error;
//     }
// };

export const findUserById = async (userId: number): Promise<boolean> => {
    try {
        const userRepository = AppDataSource.getRepository(UserEntity);
        return await userRepository.exists({ where: { id: userId } });
    } catch (error) {
        console.log("Error in findUser db operation");
        throw error;
    }
};
