import { Messages, ResponseStatus } from "@utilities/objects";

export const addFcmTokenSchema = {
    body: {
        type: "object",
        properties: {
            token: { type: "string", minLength: 1 },
        },
        required: ["token"],
        additionalProperties: false,
        errorMessage: {
            required: {
                token: "FCM token is required",
            },
            properties: {
                token: "FCM token cannot be empty",
            },
            additionalProperties: "No extra fields allowed",
        },
    },

    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: "FCM token saved successfully" },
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
                    example: ["FCM token is required"],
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
