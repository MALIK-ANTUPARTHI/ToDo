import { Messages, ResponseStatus, TaskStatus } from "@utilities/objects";

export const addTaskSchema = {
    body: {
        type: "object",
        properties: {
            name: { type: "string", minLength: 1 },
            description: { type: "string", minLength: 1 },
        },
        required: ["name"],
        additionalProperties: false,
        errorMessage: {
            required: {
                name: "name is required",
            },
            properties: {
                name: "Task name cannot be empty",
                description: "Description cannot be empty",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.TASK_ADD_SUCCESS },
                data: {
                    type: "object",
                },
            },
            required: ["status", "message", "data"],
        },
        400: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: {
                    type: "array",
                    items: { type: "string" },
                    example: ["name is required", "Task name cannot be empty"],
                },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
        500: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: { type: "string", example: Messages.SERVER_ERROR },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
    },
};

export const getTaskSchema = {
    params: {
        type: "object",
        properties: {
            taskId: { type: "integer", minimum: 1 },
        },
        required: ["taskId"],
        additionalProperties: false,
        errorMessage: {
            required: {
                taskId: "taskId is required",
            },
            properties: {
                taskId: "taskId should be atleast 1",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.TASK_GET_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        id: { type: "number", example: 1 },
                        name: { type: "string", example: "Call to denny and talk" },
                        description: {
                            type: ["string", "null"],
                            example: "Yeaa, It's been a long time.",
                        },
                        status: { type: "string", example: TaskStatus.PENDING },
                        createdDate: {
                            type: "string",
                            format: "date-time",
                            example: "2025-10-15T12:30:00.000Z",
                        },
                        startedDate: {
                            type: ["string", "null"],
                            format: "date-time",
                            example: "2025-10-15T12:30:00.000Z",
                        },
                        completedDate: {
                            type: ["string", "null"],
                            format: "date-time",
                            example: null,
                        },
                        parentTaskId: { type: ["number", "null"], example: null },
                        // attachments: {
                        //     type: "array",
                        //     items: { type: "string", format: "uri", example: "https://myapp.com/uploads/file1.jpg" },
                        //     example: [
                        //         "https://myapp.com/uploads/doc1.pdf",
                        //         "https://myapp.com/uploads/image1.png"
                        //     ]
                        // }
                        attachments: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    id: { type: "number", example: 2 },
                                    fileName: { type: "string", example: "AIB.mp4" },
                                    fileType: { type: "string", example: "video/mp4" },
                                    key: {
                                        type: "string",
                                        example:
                                            "user-1/task-21/My%20Profile%20Pic-removebg-preview.jpg",
                                    },
                                    s3Url: {
                                        type: "string",
                                        example:
                                            "https://todo-attachments-tilicho.s3.amazonaws.com/user-1/task-21/My%20Profile%20Pic-removebg-preview.jpg",
                                    },
                                    accessUrl: { type: "string", example: "https:/....." },
                                },
                                required: ["id", "fileName", "fileType", "s3Url", "accessUrl"],
                            },
                        },
                    },
                    required: [
                        "id",
                        "name",
                        "description",
                        "status",
                        "createdDate",
                        "startedDate",
                        "completedDate",
                        "parentTaskId",
                        "attachments",
                    ],
                },
            },
            required: ["status", "message", "data"],
        },
        400: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: {
                    type: "array",
                    items: { type: "string" },
                    example: ["taskId is required", "No extra fields allowed"],
                },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
        404: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: {
                    type: "array",
                    items: { type: "string" },
                    example: ["Task not found"],
                },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
        500: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: { type: "string", example: Messages.SERVER_ERROR },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
    },
};

export const deleteTaskSchema = {
    params: {
        type: "object",
        properties: {
            taskId: { type: "integer", minimum: 1 },
        },
        required: ["taskId"],
        additionalProperties: false,
        errorMessage: {
            required: {
                taskId: "taskId is required",
            },
            properties: {
                taskId: "taskId should be atleast 1",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.TASK_DELETE_SUCCESS },
                data: {
                    type: "object",
                },
            },
            required: ["status", "message", "data"],
        },
        400: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: {
                    type: "array",
                    items: { type: "string" },
                    example: ["taskId is required", "No extra fields allowed"],
                },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
        404: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: {
                    type: "array",
                    items: { type: "string" },
                    example: ["Task not found"],
                },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
        500: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: { type: "string", example: Messages.SERVER_ERROR },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
    },
};

export const getAllTasksSchema = {
    querystring: {
        type: "object",
        properties: {
            status: { type: "string", enum: Object.values(TaskStatus) },
            page: { type: "number", minimum: 1, default: 1 },
            limit: { type: "number", minimum: 1, maximum: 100, default: 10 },
        },
        additionalProperties: false,
        errorMessage: {
            properties: {
                status: `status must be one of the following: "pending", "progress", "completed"`,
                page: "page must be a positive number",
                limit: "limit must be a positive number up to 100",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.ALL_TASKS_GET_SUCCESS },
                data: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            id: { type: "number", example: 1 },
                            name: { type: "string", example: "Call to denny and talk" },
                            description: {
                                type: ["string", "null"],
                                example: "Yeaa, It's been a long time.",
                            },
                            status: { type: "string", example: TaskStatus.PENDING },
                            createdDate: {
                                type: "string",
                                format: "date-time",
                                example: "2025-10-15T12:30:00.000Z",
                            },
                            startedDate: {
                                type: ["string", "null"],
                                format: "date-time",
                                example: "2025-10-15T12:30:00.000Z",
                            },
                            completedDate: {
                                type: ["string", "null"],
                                format: "date-time",
                                example: null,
                            },
                            parentTaskId: { type: ["number", "null"], example: null },
                        },
                        required: [
                            "id",
                            "name",
                            "description",
                            "status",
                            "createdDate",
                            "startedDate",
                            "completedDate",
                            "parentTaskId",
                        ],
                    },
                    example: [
                        {
                            id: 1,
                            name: "Call to Denny and talk",
                            description: "Yeaa, It's been a long time.",
                            status: TaskStatus.PENDING,
                            createdDate: "2025-10-15T12:30:00.000Z",
                            startedDate: null,
                            completedDate: null,
                            parentTaskId: null,
                        },
                    ],
                },
            },
            required: ["status", "message", "data"],
        },
        500: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: { type: "string", example: Messages.SERVER_ERROR },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
    },
};

export const updateTaskSchema = {
    params: {
        type: "object",
        properties: {
            taskId: { type: "integer", minimum: 1 },
        },
        required: ["taskId"],
        additionalProperties: false,
        errorMessage: {
            required: {
                taskId: "taskId is required",
            },
            properties: {
                taskId: "taskId should be atleast 1",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    body: {
        type: "object",
        properties: {
            name: { type: "string", minLength: 1 },
            description: { type: "string", minLength: 1 },
            status: { type: "string", enum: Object.values(TaskStatus) },
        },
        additionalProperties: false,
        errorMessage: {
            properties: {
                name: "name should not be empty",
                description: "description cannot be empty",
                status: `status should be one of the following : "pending", "progress", "completed"`,
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.TASK_UPDATE_SUCCESS },
                data: {
                    type: "object",
                },
            },
            required: ["status", "message", "data"],
        },
        500: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.FAILED },
                message: { type: "string", example: Messages.SERVER_ERROR },
                data: { type: "object" },
            },
            required: ["status", "message", "data"],
        },
    },
};

export const addSubTaskSchema = {
    params: {
        type: "object",
        properties: {
            parentTaskId: { type: "integer", minimum: 1 },
        },
        required: ["parentTaskId"],
        additionalProperties: false,
        errorMessage: {
            required: {
                parentTaskId: "parentTaskId is required",
            },
            properties: {
                parentTaskId: "parentTaskId should be atleast 1",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    ...addTaskSchema,
};

export const getAllSubTasks = {
    params: {
        type: "object",
        properties: {
            parentTaskId: { type: "integer", minimum: 1 },
        },
        required: ["parentTaskId"],
        additionalProperties: false,
        errorMessage: {
            required: {
                parentTaskId: "parentTaskId is required",
            },
            properties: {
                parentTaskId: "parentTaskId should be atleast 1",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    ...getAllTasksSchema,
};
