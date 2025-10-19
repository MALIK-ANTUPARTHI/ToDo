import {
    addSubTaskController,
    addTaskController,
    deleteTaskController,
    getAllSubTasksController,
    getAllTasksController,
    getTaskController,
    updateTaskController,
} from "@controllers/taskControllers";
import { authenticate } from "@middlewares/jwtVerification";
import {
    addSubTaskSchema,
    addTaskSchema,
    deleteTaskSchema,
    getAllSubTasks,
    getAllTasksSchema,
    getTaskSchema,
    updateTaskSchema,
} from "@schemas/taskSchemas";
import type { FastifyInstance } from "fastify";

export const taskRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    fastify.post("/task", { schema: addTaskSchema }, addTaskController);

    fastify.get("/task/:taskId", { schema: getTaskSchema }, getTaskController);

    fastify.delete("/task/:taskId", { schema: deleteTaskSchema }, deleteTaskController);

    fastify.get("/tasks", { schema: getAllTasksSchema }, getAllTasksController);

    fastify.patch("/task/:taskId", { schema: updateTaskSchema }, updateTaskController);

    fastify.post("/task/:parentTaskId/subtask", { schema: addSubTaskSchema }, addSubTaskController);

    fastify.get(
        "/task/:parentTaskId/subtasks",
        { schema: getAllSubTasks },
        getAllSubTasksController,
    );
};
