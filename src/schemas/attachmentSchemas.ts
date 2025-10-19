import { Messages, ResponseStatus } from "@utilities/objects";

export const addAttachmentSchema = {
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
                message: { type: "string", example: Messages.ATTACHMENT_ADD_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        uploadedFiles: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    id: { type: "number", example: 1 },
                                    fileName: {
                                        type: "string",
                                        example: "My Profile Pic-removebg-preview.jpg",
                                    },
                                    fileType: { type: "string", example: "image/jpeg" },
                                    uploadedDate: {
                                        type: "string",
                                        format: "date-time",
                                        example: "2025-10-16 17:06:01.559631",
                                    },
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
                                    accessUrl: { type: "string", example: "http/......" },
                                },
                                required: [
                                    "id",
                                    "fileName",
                                    "fileType",
                                    "s3Url",
                                    "key",
                                    "uploadedDate",
                                    "accessUrl",
                                ],
                            },
                        },
                        errors: {
                            type: "array",
                            items: {
                                type: "string",
                                example: "File name already exists",
                            },
                        },
                    },
                    required: ["uploadedFiles", "errors"],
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
                    example: ["taskId is required", "taskId should be atleast 1"],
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

export const getAllAttachmentsSchema = {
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
                message: { type: "string", example: Messages.ATTACHMENT_ADD_SUCCESS },
                data: {
                    type: "object",
                    properties: {
                        attachmentInfos: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    id: { type: "number", example: 1 },
                                    fileName: {
                                        type: "string",
                                        example: "My Profile Pic-removebg-preview.jpg",
                                    },
                                    fileType: { type: "string", example: "image/jpeg" },
                                    uploadedDate: {
                                        type: "string",
                                        format: "date-time",
                                        example: "2025-10-16 17:06:01.559631",
                                    },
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
                                    accessUrl: { type: "string", example: "http/..." },
                                },
                                required: [
                                    "id",
                                    "fileName",
                                    "fileType",
                                    "s3Url",
                                    "key",
                                    "uploadedDate",
                                    "accessUrl",
                                ],
                            },
                        },
                    },
                    required: ["attachmentInfos"],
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
                    example: ["taskId is required", "taskId should be atleast 1"],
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

export const deleteSelectedAttachmentsSchema = {
    body: {
        type: "object",
        properties: {
            attachments: {
                type: "array",
                minItems: 1,
                items: {
                    type: "object",
                    properties: {
                        id: { type: "number", minimum: 1, errorMessage: "id should be atleast 1" },
                        key: {
                            type: "string",
                            minLength: 1,
                            errorMessage: "key should not be empty",
                        },
                    },
                    required: ["id", "key"],
                    additionalProperties: false,
                    errorMessage: {
                        required: "Each attachment must have id and key",
                        additionalProperties: "No extra fields allowed",
                    },
                },
                errorMessage: {
                    minItems: "Attachments array cannot be empty",
                },
            },
        },
        required: ["attachments"],
        additionalProperties: false,
        errorMessage: {
            required: "Request body must include attachments array",
            additionalProperties: "No extra fields allowed",
        },
    },
    response: {
        200: {
            type: "object",
            properties: {
                status: { type: "string", example: ResponseStatus.SUCCESS },
                message: { type: "string", example: Messages.ATTACHMENT_DELETE_SUCCESS },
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
                    example: ["id is required", "No extra fields allowed"],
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
                    example: ["Attachment Not Found"],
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
