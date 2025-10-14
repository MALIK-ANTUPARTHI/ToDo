import { TaskEntity } from "@entities/Task";
import { AppDataSource } from "db";
import type { DeleteResult, Repository } from "typeorm";

const taskRepository: Repository<TaskEntity> = AppDataSource.getRepository(TaskEntity);

export const addTask = async (name: string, description: string, userId: number): Promise<void> => {
    try {
        const task: TaskEntity = taskRepository.create({ name, description, user: { id: userId } });
        await taskRepository.save(task);
    } catch (error) {
        console.log("Error in addTask db operation");
        throw error;
    }
};

export const getTaskById = async (taskId: number): Promise<TaskEntity | null> => {
    try {
        const task: TaskEntity | null = await taskRepository.findOne({ where: { id: taskId } });
        return task;
    } catch (error) {
        console.log("Error in getTaskById db operation");
        throw error;
    }
};

export const getAllTasksByUserId = async (userId: number): Promise<TaskEntity[]> => {
    try {
        const tasks: TaskEntity[] = await taskRepository.find({
            where: { user: { id: userId } },
        });
        return tasks;
    } catch (error) {
        console.log("Error in getAllTasksByUserId db operation");
        throw error;
    }
};

export const deleteTaskById = async (taskId: number): Promise<DeleteResult> => {
    try {
        return await taskRepository.delete({ id: taskId });
    } catch (error) {
        console.log("Error in deleteTaskById db operation");
        throw error;
    }
};
