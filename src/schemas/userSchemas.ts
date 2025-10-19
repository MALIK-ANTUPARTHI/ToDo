import { Messages, ResponseStatus } from "@utilities/objects";

export const getUserSchema = {
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.USER_GET_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        id: { type: "number", example: "1" },
                        userName: { type: "string", example: "malik" },
                    },
                    required: ["id", "userName"],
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

export const deleteUserSchema = {
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.USER_DELETE_SUCCESS },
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

export const updateUserSchema = {
    body: {
        type: "object",
        properties: {
            userName: { type: "string", minLength: 1 },
        },
        additionalProperties: false,
        errorMessage: {
            properties: {
                userName: "User Name cannot be empty",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.USER_UPDATE_SUCCESS },
                data: { type: "object" },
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
                    example: ["User Name cannot be empty", "No extra fields allowed"],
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
