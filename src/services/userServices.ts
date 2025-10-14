import type { UserEntity } from "@entities/User";
import { deleteUser, getUser } from "repositories/userRepository";

export const getUserService = async (userId: number): Promise<UserEntity> => {
    try {
        const user: UserEntity | null = await getUser(userId);
        return user!;
    } catch (error: unknown) {
        console.log("Error in getUserService");
        throw error;
    }
};

export const deleteUserService = async (userId: number): Promise<void> => {
    try {
        await deleteUser(userId);
    } catch (error: unknown) {
        console.log("Error in deleteUserService");
        throw error;
    }
};

// export const getAllUsersService = async () => {
//     try {
//         return await getAllUsers();
//     } catch (error) {
//         console.log("Error in getAllUsersService");
//         throw error;
//     }
// };
