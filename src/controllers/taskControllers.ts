import type { jwtPayLoad, Task } from "@utilities/interfaces";
import {
    addTaskService,
    deleteTaskService,
    getAllTasksService,
    getTaskService,
} from "@services/taskServices";
import { Codes, Messages } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";
import { clientErrorReply, serverErrorReply, successReply } from "@utilities/replies";
import { NotFoundError } from "@errors/customErrors";
import type { TaskEntity } from "@entities/Task";

export const addTaskController = async (
    request: FastifyRequest<{ Body: Task }>,
    reply: FastifyReply,
): Promise<void> => {
    const { name, description }: Task = request.body;
    const { id }: jwtPayLoad = request.user as jwtPayLoad;
    try {
        await addTaskService(name, description, id);
        return successReply(reply, Messages.taskAddSuccess, {});
    } catch (error: unknown) {
        console.log("Unknown Error in addTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const getTaskController = async (
    request: FastifyRequest<{ Params: { taskId: number } }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: { taskId: number } = request.params;
    try {
        const task: TaskEntity = await getTaskService(taskId);
        return successReply(reply, Messages.taskGetSuccess, { task });
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        console.log("Unknown Error in getTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const deleteTaskController = async (
    request: FastifyRequest<{ Params: { taskId: number } }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: { taskId: number } = request.params;
    try {
        await deleteTaskService(taskId);
        return successReply(reply, Messages.taskDeleteSuccess, {});
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        console.log("UnknownError in deleteTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const getAllTasksController = async (
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: jwtPayLoad = request.user as jwtPayLoad;
    try {
        const tasks: TaskEntity[] = await getAllTasksService(id);
        return successReply(reply, Messages.allTasksGetSuccess, tasks);
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        console.log("Unknown Error in getAllTasksController: ", error);
        return serverErrorReply(reply);
    }
};
