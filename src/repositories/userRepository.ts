import { User } from "@entities/User";
import { AppDataSource } from "db";

const userRepository = AppDataSource.getRepository(User);

export const addUser = async (userName: string) => {
    try {
        const user = userRepository.create({ userName });
        return await userRepository.save(user);
    } catch (error) {
        console.log("Error in createUser db operation");
        throw error;
    }
};

export const getUser = async (id: number) => {
    try {
        return await userRepository.findOne({ where: { id }, relations: ["tasks"] });
    } catch (error) {
        console.log("Error in getUser db operation");
        throw error;
    }
};

export const deleteUser = async (id: number) => {
    try {
        return await userRepository.delete({ id });
    } catch (error) {
        console.log("Error in deleteUser db operation");
        throw error;
    }
};

export const getAllUsers = async () => {
    try {
        return await userRepository.find();
    } catch (error) {
        console.log("Error in getAllUsers db operation");
        throw error;
    }
};

export const findUserById = async (userId: number) => {
    try {
        return await userRepository.exists({ where: { id: userId } });
    } catch (error) {
        console.log("Error in findUser db operation");
        throw error;
    }
};
