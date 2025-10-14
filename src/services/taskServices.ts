import {
    addTask,
    deleteTaskById,
    getAllTasksByUserId,
    getTaskById,
} from "repositories/taskRepository";
import { findUserById, getUser } from "repositories/userRepository";

export const addTaskService = async (name: string, description: string, userId: number) => {
    try {
        const user = await getUser(userId);
        await addTask(name, description, user!);
    } catch (error) {
        console.log("Error in addTaskService");
        throw error;
    }
};

export const getTaskService = async (taskId: number) => {
    try {
        const task = await getTaskById(taskId);
        return task;
    } catch (error) {
        console.log("Error in getTaskService");
        throw error;
    }
};

export const deleteTaskService = async (taskId: number) => {
    try {
        const task = await deleteTaskById(taskId);
        return task;
    } catch (error) {
        console.log("Error in deleteTaskService");
        throw error;
    }
};

export const getAllTasksService = async (userId: number) => {
    try {
        const userExist = await findUserById(userId);
        if (!userExist) {
            return false;
        }
        const tasks = await getAllTasksByUserId(userId);
        return tasks;
    } catch (error) {
        console.log("Error in getAllTasksService");
        throw error;
    }
};
