import type {
    SubTaskParamsInterface,
    AddTaskInterface,
    GetTaskQueryParamInterface,
    JwtPayLoad,
    MainTaskParamsInterface,
    UpdateTaskInterface,
} from "@utilities/interfaces";
import {
    addSubTaskService,
    addTaskService,
    deleteTaskService,
    getAllTasksService,
    getTaskService,
    updateTaskService,
} from "@services/taskServices";
import { Codes, Messages } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";
import { clientErrorReply, serverErrorReply, successReply } from "@utilities/replies";
import { NotFoundError } from "@errors/customErrors";
import type { TaskEntity } from "@entities/Task";

export const addTaskController = async (
    request: FastifyRequest<{ Body: AddTaskInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { name, description }: AddTaskInterface = request.body;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await addTaskService(name, id, description);
        return successReply(reply, Messages.TASK_ADD_SUCCESS, {});
    } catch (error: unknown) {
        console.log("Unknown Error in addTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const getTaskController = async (
    request: FastifyRequest<{ Params: MainTaskParamsInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: MainTaskParamsInterface = request.params;
    try {
        const task: TaskEntity = await getTaskService(taskId);
        //console.log("In controller : ", task)
        return successReply(reply, Messages.TASK_GET_SUCCESS, task);
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        console.log("Unknown Error in getTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const deleteTaskController = async (
    request: FastifyRequest<{ Params: MainTaskParamsInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { taskId }: MainTaskParamsInterface = request.params;
    try {
        await deleteTaskService(taskId);
        return successReply(reply, Messages.TASK_DELETE_SUCCESS, {});
    } catch (error: unknown) {
        if (error instanceof NotFoundError) {
            return clientErrorReply(reply, Codes.NOT_FOUND, error.message);
        }

        console.log("UnknownError in deleteTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const getAllTasksController = async (
    request: FastifyRequest<{ Querystring: GetTaskQueryParamInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    const queries: GetTaskQueryParamInterface = request.query;
    try {
        const tasks: TaskEntity[] = await getAllTasksService(id, queries, null);
        return successReply(reply, Messages.ALL_TASKS_GET_SUCCESS, tasks);
    } catch (error: unknown) {
        console.log("Unknown Error in getAllTasksController: ", error);
        return serverErrorReply(reply);
    }
};

export const updateTaskController = async (
    request: FastifyRequest<{ Body: UpdateTaskInterface; Params: MainTaskParamsInterface }>,
    reply: FastifyReply,
): Promise<void> => {
    const updates: UpdateTaskInterface = request.body;
    const { taskId }: MainTaskParamsInterface = request.params;
    try {
        await updateTaskService(taskId, updates);
        return successReply(reply, Messages.TASK_UPDATE_SUCCESS, {});
    } catch (error: unknown) {
        console.log("Unknown Error in updateTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const addSubTaskController = async (
    request: FastifyRequest<{ Body: AddTaskInterface; Params: SubTaskParamsInterface }>,
    reply: FastifyReply,
) => {
    const { name, description }: AddTaskInterface = request.body;
    const { parentTaskId }: SubTaskParamsInterface = request.params;
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    try {
        await addSubTaskService(id, parentTaskId, name, description);
        return successReply(reply, Messages.TASK_ADD_SUCCESS, {});
    } catch (error: unknown) {
        console.log("Unknown Error in addTaskController: ", error);
        return serverErrorReply(reply);
    }
};

export const getAllSubTasksController = async (
    request: FastifyRequest<{
        Querystring: GetTaskQueryParamInterface;
        Params: SubTaskParamsInterface;
    }>,
    reply: FastifyReply,
): Promise<void> => {
    const { id }: JwtPayLoad = request.user as JwtPayLoad;
    const { parentTaskId }: SubTaskParamsInterface = request.params;
    const queries: GetTaskQueryParamInterface = request.query;
    try {
        const tasks: TaskEntity[] = await getAllTasksService(id, queries, parentTaskId);
        return successReply(reply, Messages.ALL_TASKS_GET_SUCCESS, tasks);
    } catch (error: unknown) {
        console.log("Unknown Error in getAllTasksController: ", error);
        return serverErrorReply(reply);
    }
};
