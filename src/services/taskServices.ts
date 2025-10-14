import type { TaskEntity } from "@entities/Task";
import { NotFoundError } from "@errors/customErrors";
import {
    addTask,
    deleteTaskById,
    getAllTasksByUserId,
    getTaskById,
} from "repositories/taskRepository";
import { findUserById } from "repositories/userRepository";
import type { DeleteResult } from "typeorm";

export const addTaskService = async (
    name: string,
    description: string,
    userId: number,
): Promise<void> => {
    try {
        await addTask(name, description, userId);
    } catch (error: unknown) {
        console.log("Error in addTaskService");
        throw error;
    }
};

export const getTaskService = async (taskId: number): Promise<TaskEntity> => {
    try {
        const task: TaskEntity | null = await getTaskById(taskId);
        if (task === null) {
            throw new NotFoundError("Task Not Found");
        }

        return task;
    } catch (error: unknown) {
        console.log("Error in getTaskService");
        throw error;
    }
};

export const deleteTaskService = async (taskId: number): Promise<void> => {
    try {
        const task: DeleteResult = await deleteTaskById(taskId);
        if (task.affected === 0) {
            throw new NotFoundError("Task Not Found");
        }
    } catch (error: unknown) {
        console.log("Error in deleteTaskService");
        throw error;
    }
};

export const getAllTasksService = async (userId: number): Promise<TaskEntity[]> => {
    try {
        const userExist: boolean = await findUserById(userId);
        if (!userExist) {
            throw new NotFoundError("User Not Exists");
        }

        const tasks: TaskEntity[] = await getAllTasksByUserId(userId);
        return tasks;
    } catch (error: unknown) {
        console.log("Error in getAllTasksService");
        throw error;
    }
};
