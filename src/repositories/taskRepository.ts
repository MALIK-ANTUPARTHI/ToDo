import { Task } from "@entities/Task";
import { AppDataSource } from "db";
import type { User } from "@entities/User";

const taskRepository = AppDataSource.getRepository(Task);

export const addTask = async (name: string, description: string, user: User) => {
    try {
        const task = taskRepository.create({ name, description, user });
        await taskRepository.save(task);
    } catch (error) {
        console.log("Error in addTask db operation");
        throw error;
    }
};

export const getTaskById = async (taskId: number) => {
    try {
        const task = await taskRepository.findOne({ where: { id: taskId }, relations: ["user"] });
        return task;
    } catch (error) {
        console.log("Error in getTaskById db operation");
        throw error;
    }
};

export const getAllTasksByUserId = async (userId: number) => {
    try {
        const tasks = await taskRepository.find({
            where: { user: { id: userId } },
            relations: ["user"],
        });
        return tasks;
    } catch (error) {
        console.log("Error in getAllTasksByUserId db operation");
        throw error;
    }
};

export const deleteTaskById = async (taskId: number) => {
    try {
        return await taskRepository.delete({ id: taskId });
    } catch (error) {
        console.log("Error in deleteTaskById db operation");
        throw error;
    }
};
