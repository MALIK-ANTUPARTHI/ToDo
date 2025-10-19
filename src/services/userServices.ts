import type { UserEntity } from "@entities/User";
import { ServerError } from "@errors/customErrors";
import { getAllTasksForDeletion } from "@repositories/taskRepository";
import type { UpdateUserInterface } from "@utilities/interfaces";
import { deleteUser, getUser, updateUser } from "repositories/userRepository";
import { deleteTaskService } from "./taskServices";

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
        const tasks: number[] = await getAllTasksForDeletion(userId);
        for (const id of tasks) {
            await deleteTaskService(id);
        }

        const status = await deleteUser(userId);
        if (status.affected === 0) {
            throw new ServerError("Deletion Failed. Some Problem encountered.");
        }
    } catch (error: unknown) {
        console.log("Error in deleteUserService");
        throw error;
    }
};

export const updateUserService = async (
    userId: number,
    updates: UpdateUserInterface,
): Promise<void> => {
    try {
        const status = await updateUser(userId, updates);
        if (status.affected === 0) {
            throw new ServerError("Updation Failed. Some Problem encountered.");
        }
    } catch (error) {
        console.log("Error in updateUserService");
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
