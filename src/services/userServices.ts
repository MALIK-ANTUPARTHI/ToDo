import { deleteUser, getAllUsers, getUser } from "repositories/userRepository";

export const getUserService = async (userId: number) => {
    try {
        const user = await getUser(userId);
        return user;
    } catch (error) {
        console.log("Error in getUserService");
        throw error;
    }
};

export const deleteUserService = async (userId: number) => {
    try {
        const user = await deleteUser(userId);
        return user;
    } catch (error) {
        console.log("Error in deleteUserService");
        throw error;
    }
};

export const getAllUsersService = async () => {
    try {
        return await getAllUsers();
    } catch (error) {
        console.log("Error in getAllUsersService");
        throw error;
    }
};
