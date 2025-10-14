import {
    addTaskController,
    deleteTaskController,
    getAllTasksController,
    getTaskController,
} from "@controllers/taskControllers";
import { authenticate } from "@middlewares/jwtVerification";
import type { FastifyInstance } from "fastify";

export const taskRoutes = (fastify: FastifyInstance): void => {
    fastify.addHook("preHandler", authenticate);

    fastify.post("/task", addTaskController);

    fastify.get("/task/:taskId", getTaskController);

    fastify.delete("/task/:taskId", deleteTaskController);

    fastify.get("/tasks", getAllTasksController);
};
