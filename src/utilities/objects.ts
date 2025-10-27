export const ResponseStatus = {
    SUCCESS: "success",
    FAILED: "failed",
};

export const Messages = {
    SIGNUP_SUCCESS: "Successfully signed up",
    SERVER_ERROR: "Internal Server Error",
    LOGIN_SUCCESS: "Successfully logged in",
    TASK_ADD_SUCCESS: "Successfully added the task",
    TASK_UPDATE_SUCCESS: "Successfully updated the task",
    TASK_GET_SUCCESS: "Successfully retrieved the task",
    TASK_DELETE_SUCCESS: "Successfully deleted the task",
    ALL_TASKS_GET_SUCCESS: "Successfully retrieved all tasks",
    USER_GET_SUCCESS: "Successfully retrieved user data",
    USER_DELETE_SUCCESS: "Successfully deleted user",
    USER_UPDATE_SUCCESS: "Successfully updated user",
    ATTACHMENT_ADD_SUCCESS: "Successfully added the attachment",
    ATTACHMENT_DELETE_SUCCESS: "Successfully deleted the selected attachments",
    ATTACHMENT_GET_SUCCESS: "Successfully retrieved all attachments",
    ADD_FCM_TOKEN: "Successfully added FCM token",
};

export const Codes = {
    OK: 200,
    NOT_FOUND: 404,
    BAD_REQUEST: 400,
    INTERNAL_SERVER_ERROR: 500,
};

export const JWT_Constants = {
    EXPIRES_IN: "5h",
};

export const TaskStatus = {
    PENDING: "pending",
    PROGRESS: "progress",
    COMPLETED: "completed",
};

export const S3_Access = {
    EXPIRES_IN_SEC: 300,
};
