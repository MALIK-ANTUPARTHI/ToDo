import type { TaskEntity } from "@entities/Task";
import { NotFoundError } from "@errors/customErrors";
import type {
    GetTaskQueryParamInterface,
    GetTaskWhereConditionsInterface,
    SubTasksAttachmentsDeletion,
    UpdateTaskInterface,
} from "@utilities/interfaces";
import {
    addTask,
    deleteTaskById,
    findTask,
    getAllSubTasksAndAttachmentsForDeletion,
    getAllTasksByUserId,
    getTaskById,
    updateTask,
} from "repositories/taskRepository";
import { IsNull } from "typeorm";
import { deleteSelectedAttachmentsS3Service, getAllAttachmentsPreSignedUrls } from "./s3Services";
import { getAllAttachmentsForDeletion } from "@repositories/attachmentRepository";

export const addTaskService = async (
    name: string,
    userId: number,
    description?: string,
): Promise<void> => {
    try {
        await addTask(name, userId, description);
    } catch (error: unknown) {
        console.log("Error in addTaskService");
        throw error;
    }
};

export const getTaskService = async (taskId: number): Promise<TaskEntity> => {
    try {
        const task: TaskEntity | null = await getTaskById(taskId);
        //console.log(task)
        if (task === null) {
            throw new NotFoundError("Task Not Found");
        }

        const updatedAttachments = await Promise.all(
            task.attachments.map(async (attachment) => {
                const accessUrl = await getAllAttachmentsPreSignedUrls(attachment.s3Url);
                return {
                    ...attachment,
                    accessUrl,
                };
            }),
        );
        task.attachments = updatedAttachments;
        return task;
    } catch (error: unknown) {
        console.log("Error in getTaskService");
        throw error;
    }
};

export const deleteTaskService = async (taskId: number): Promise<void> => {
    try {
        const isExists = await findTask(taskId);
        if (!isExists) {
            throw new NotFoundError("Task Not Found");
        }

        const results: SubTasksAttachmentsDeletion = await deleteByRecursion(taskId);
        const keys = [...(await getAllAttachmentsForDeletion(taskId)), ...results.keys];
        //console.log("task : ",taskId,keys)
        await deleteTaskById(taskId);
        await deleteSelectedAttachmentsS3Service(keys);
    } catch (error: unknown) {
        console.log("Error in deleteTaskService");
        throw error;
    }
};

const deleteByRecursion = async (taskId: number): Promise<SubTasksAttachmentsDeletion> => {
    const subTaskIdsAndAttachmentKeys: SubTasksAttachmentsDeletion =
        await getAllSubTasksAndAttachmentsForDeletion(taskId);

    const results = await Promise.all(
        subTaskIdsAndAttachmentKeys.taskIds.map((subTaskId) => deleteByRecursion(subTaskId)),
    );

    const allTaskIds = [
        ...subTaskIdsAndAttachmentKeys.taskIds,
        ...results.flatMap((row) => row.taskIds),
    ];

    // const allAttachmentIds = [
    //     ...subTaskIdsAndAttachmentIds.attachmentIds,
    //     ...results.flatMap((row) => row.attachmentIds),
    // ];

    const allKeys = [...subTaskIdsAndAttachmentKeys.keys, ...results.flatMap((row) => row.keys)];

    return { taskIds: allTaskIds, keys: allKeys };
};

export const getAllTasksService = async (
    userId: number,
    queries: GetTaskQueryParamInterface,
    parentTaskId: number | null,
): Promise<TaskEntity[]> => {
    try {
        //console.log(queries)
        if (parentTaskId) {
            const isExists = await findTask(parentTaskId);
            if (!isExists) {
                throw new NotFoundError("Task Not Found");
            }
        }

        const conditions: GetTaskWhereConditionsInterface = {
            user: { id: userId },
            parentTaskId: parentTaskId ?? IsNull(),
        };
        if (queries.status) {
            conditions.status = queries.status;
        }

        const skip = (queries.page - 1) * queries.limit;
        const tasks: TaskEntity[] = await getAllTasksByUserId(skip, queries.limit, conditions);

        return tasks;
    } catch (error: unknown) {
        console.log("Error in getAllTasksService");
        throw error;
    }
};

export const updateTaskService = async (
    taskId: number,
    updates: UpdateTaskInterface,
): Promise<void> => {
    try {
        const task: TaskEntity = await getTaskService(taskId);

        if (updates.status) {
            if (updates.status === "progress") {
                updates.startedDate = new Date();
                updates.completedDate = null;
            } else if (updates.status === "completed") {
                updates.completedDate = new Date();
                if (task.startedDate === null) {
                    updates.startedDate = new Date();
                }
            } else {
                updates.startedDate = null;
                updates.completedDate = null;
            }
        }
        //console.log(updates)

        await updateTask(task, updates);
    } catch (error: unknown) {
        console.log("Error in updateTaskService");
        throw error;
    }
};

export const addSubTaskService = async (
    userId: number,
    parentTaskId: number,
    name: string,
    description?: string,
): Promise<void> => {
    try {
        await addTask(name, userId, description, parentTaskId);
    } catch (error: unknown) {
        console.log("Error in addSubTaskService");
        throw error;
    }
};
