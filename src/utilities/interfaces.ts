import type { AttachmentsEntity } from "@entities/Attachments";
import type { UserEntity } from "@entities/User";
import type { FindOperator } from "typeorm";

export interface SignUp {
    userName?: string;
    phoneNumber: string;
    password: string;
    confirmPassword?: string;
}

export interface JwtPayLoad {
    id: number;
    userName: string;
    phoneNumber: string;
}

export interface UpdateUserInterface {
    userName?: string;
}

export interface AddTaskInterface {
    name: string;
    description?: string;
}

export interface UpdateTaskInterface {
    name?: string;
    description?: string;
    status?: string;
    startedDate?: Date | null;
    completedDate?: Date | null;
}

export interface GetTaskQueryParamInterface {
    status?: string;
    page: number;
    limit: number;
}

export interface GetTaskWhereConditionsInterface {
    user: Partial<UserEntity>;
    parentTaskId: number | FindOperator<number>;
    status?: string;
}

// IsNull() returns FindOperator<any>

export interface SubTaskParamsInterface {
    parentTaskId: number;
}

export interface MainTaskParamsInterface {
    taskId: number;
}

export interface AttachmentInterface {
    id: number;
    fileName: string;
    fileType: string;
    uploadedDate: Date;
    s3Url: string;
    key: string;
    //fileBuffer ?: Buffer<ArrayBufferLike>; //optional, and im not sending it in response as facing some issue with it.
    //base64?: string;
    accessUrl?: string;
}

export interface AttachmentBodyArrayInterface {
    attachments: Partial<AttachmentsEntity>[];
}

export interface SubTasksAttachmentsDeletion {
    taskIds: number[];
    //attachmentIds: number[];
    keys: string[];
}

export interface AddFcmTokenBodyInterface {
    token: string;
}

export interface FcmMessage {
    notification: { title: string; body: string };
    token: string;
    data?: Record<string, string>;
}

export interface GcmPayload {
    notification: {
        title: string;
        body: string;
    };
    data?: Record<string, string>; // optional custom data
}
