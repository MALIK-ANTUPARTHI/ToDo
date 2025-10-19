import { Messages, ResponseStatus } from "@utilities/objects";

export const signupSchema = {
    body: {
        type: "object",
        properties: {
            userName: { type: "string", minLength: 1 },
            phoneNumber: { type: "string", minLength: 10 },
            password: { type: "string", minLength: 6 },
            confirmPassword: { type: "string", const: { $data: "1/password" } },
        },
        required: ["userName", "phoneNumber", "password", "confirmPassword"],
        additionalProperties: false,
        errorMessage: {
            required: {
                userName: "userName is required",
                phoneNumber: "phoneNumber is required",
                password: "password is required",
                confirmPassword: "confirmPassword is required",
            },
            properties: {
                userName: "Username cannot be empty",
                phoneNumber: "Phone number must be at least 10 digits",
                password: "Password must be at least 6 characters",
                confirmPassword: "Passwords are not matching",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.SIGNUP_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        token: { type: "string", example: "jUhgtFr45...." },
                    },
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
                    example: [
                        "Phone number already exists",
                        "Password must be at least 6 characters",
                    ],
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

export const loginSchema = {
    body: {
        type: "object",
        properties: {
            phoneNumber: { type: "string", minLength: 10 },
            password: { type: "string", minLength: 6 },
        },
        required: ["phoneNumber", "password"],
        additionalProperties: false,
        errorMessage: {
            required: {
                phoneNumber: "phoneNumber is required",
                password: "password is required",
            },
            properties: {
                phoneNumber: "Phone number must be at least 10 digits",
                password: "Password must be at least 6 characters",
            },
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.LOGIN_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        token: { type: "string", example: "jUhgtFr45...." },
                    },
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
                    example: [
                        "Phone number  is required",
                        "Password must be at least 6 characters",
                    ],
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
                    example: ["Phone number not found"],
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
