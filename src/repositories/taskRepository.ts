import { AppDataSource } from "db";
import { TaskEntity } from "@entities/Task";
import type { GetTaskWhereConditionsInterface, UpdateTaskInterface } from "@utilities/interfaces";

export const addTask = async (
    name: string,
    userId: number,
    description?: string,
    parentTaskId?: number,
): Promise<void> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        const task: TaskEntity = taskRepository.create({
            name,
            description: description ?? null,
            parentTaskId: parentTaskId ?? null,
            user: { id: userId },
        });
        await taskRepository.save(task);
    } catch (error) {
        console.log("Error in addTask db operation");
        throw error;
    }
};

export const getTaskById = async (taskId: number): Promise<TaskEntity | null> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        // const task: TaskEntity | null = await taskRepository.findOne({
        //     where: { id: taskId },
        //     relations: ["attachments"]
        // });
        const qb = taskRepository.createQueryBuilder("task");
        const tasks = await qb
            .leftJoinAndSelect("task.attachments", "attachment")
            .where("task.id = :taskId", { taskId })
            .addOrderBy("attachment.id", "DESC")
            .getOne();
        return tasks;
    } catch (error) {
        console.log("Error in getTaskById db operation");
        throw error;
    }
};

export const findTask = async (taskId: number): Promise<boolean> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        return await taskRepository.exists({
            where: { id: taskId },
        });
    } catch (error) {
        console.log("Error in findTask db operation");
        throw error;
    }
};

export const getAllTasksByUserId = async (
    skip: number,
    take: number,
    conditions: GetTaskWhereConditionsInterface,
): Promise<TaskEntity[]> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        const tasks: TaskEntity[] = await taskRepository.find({
            where: conditions,
            relations: ["attachments"],
            order: { id: "DESC" },
            skip: skip,
            take: take,
        });
        // console.log(tasks)
        return tasks;
    } catch (error) {
        console.log("Error in getAllTasksByUserId db operation");
        throw error;
    }
};

export const getAllTasksForDeletion = async (userId: number): Promise<number[]> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        const qb = taskRepository.createQueryBuilder("task");
        const tasks = (
            await qb
                .select("task.id", "id")
                .where("task.userId = :userId", { userId })
                .andWhere("task.parentTaskId IS NULL")
                .getRawMany()
        ).map((row) => row.id);
        return tasks;
    } catch (error: unknown) {
        console.log("Error in getAllTasksForDeletion db operation");
        throw error;
    }
};

export const deleteTaskById = async (taskId: number): Promise<void> => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        await taskRepository.delete({ id: taskId });
    } catch (error) {
        console.log("Error in deleteTaskById db operation");
        throw error;
    }
};

export const updateTask = async (task: TaskEntity, updates: UpdateTaskInterface) => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        //return await taskRepository.update({id : taskId}, updates);
        Object.assign(task, updates);
        await taskRepository.save(task);
    } catch (error) {
        console.log("Error in updateTask db operation");
        throw error;
    }
};

export const getAllSubTasksAndAttachmentsForDeletion = async (taskId: number) => {
    try {
        const taskRepository = AppDataSource.getRepository(TaskEntity);
        //console.log(taskId)
        const qb = taskRepository.createQueryBuilder("task");
        const tasksAndAttachments = await qb
            .leftJoin("task.attachments", "attachment")
            .select("task.id", "taskId")
            .addSelect("attachment.key", "key")
            .where("task.parentTaskId = :taskId", { taskId })
            .getRawMany();
        //console.log(tasksAndAttachments)
        const taskIds: number[] = Array.from(new Set(tasksAndAttachments.map((row) => row.taskId)));
        const keys: string[] = tasksAndAttachments
            .map((row) => row.key)
            .filter((key: string | null) => key !== null);
        return { taskIds, keys };
    } catch (error: unknown) {
        console.log("Error in getAllSubTasksForDeletion db operation");
        throw error;
    }
};
