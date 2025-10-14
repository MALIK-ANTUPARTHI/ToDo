import type { jwtPayLoad, Task } from "@utilities/interfaces";
import {
    addTaskService,
    deleteTaskService,
    getAllTasksService,
    getTaskService,
} from "@services/taskServices";
import { ResponseStatus } from "@utilities/objects";
import type { FastifyReply, FastifyRequest } from "fastify";

export const addTaskController = async (
    request: FastifyRequest<{ Body: Task }>,
    reply: FastifyReply,
) => {
    const { name, description } = request.body;
    const { id } = request.user as jwtPayLoad;
    try {
        await addTaskService(name, description, id);
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully added a Task",
            data: {},
        });
    } catch (error) {
        console.log("Error in addTaskController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const getTaskController = async (
    request: FastifyRequest<{ Params: { taskId: number } }>,
    reply: FastifyReply,
) => {
    const { taskId } = request.params;
    try {
        const task = await getTaskService(taskId);
        if (!task) {
            return reply.status(404).send({
                status: ResponseStatus.FAILED,
                message: "Task Not Found",
                data: {},
            });
        }
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully retrieved a Task",
            data: { task },
        });
    } catch (error) {
        console.log("Error in getTaskController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const deleteTaskController = async (
    request: FastifyRequest<{ Params: { taskId: number } }>,
    reply: FastifyReply,
) => {
    const { taskId } = request.params;
    try {
        const task = await deleteTaskService(taskId);
        if (task.affected === 0) {
            return reply.status(404).send({
                status: ResponseStatus.FAILED,
                message: "Task Not Found",
                data: {},
            });
        }
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully deleted a Task",
            data: {},
        });
    } catch (error) {
        console.log("Error in deleteTaskController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};

export const getAllTasksController = async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.user as jwtPayLoad;
    try {
        const tasks = await getAllTasksService(id);
        if (tasks === false) {
            return reply.status(404).send({
                status: ResponseStatus.FAILED,
                message: "User Not Exist",
                data: {},
            });
        }
        return reply.status(200).send({
            status: ResponseStatus.SUCCESS,
            message: "Successfully retrieved all Tasks",
            data: { tasks },
        });
    } catch (error) {
        console.log("Error in getAllTasksController: ", error);
        return reply.status(500).send({
            status: ResponseStatus.FAILED,
            message: "Internal Server Error",
            data: {},
        });
    }
};
