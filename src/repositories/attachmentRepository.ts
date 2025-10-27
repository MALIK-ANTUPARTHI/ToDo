import { AppDataSource } from "db";
import { AttachmentsEntity } from "@entities/Attachments";
import { In } from "typeorm";

export const addAttachment = async (
    fileName: string,
    fileType: string,
    s3Url: string,
    taskId: number,
) => {
    try {
        const attachmentRepository = AppDataSource.getRepository(AttachmentsEntity);
        const url = new URL(s3Url);
        const objectKey = url.pathname.slice(1);
        const attachment: AttachmentsEntity = attachmentRepository.create({
            fileName,
            fileType,
            key: objectKey,
            s3Url,
            task: { id: taskId },
        });
        return await attachmentRepository.save(attachment);
    } catch (error: unknown) {
        console.log("Error in addAttachment db operation");
        throw error;
    }
};

export const getAllAttachments = async (taskId: number): Promise<AttachmentsEntity[]> => {
    try {
        const attachmentRepository = AppDataSource.getRepository(AttachmentsEntity);
        const attachments: AttachmentsEntity[] = await attachmentRepository.find({
            where: {
                task: {
                    id: taskId,
                },
            },
            order: { id: "DESC" },
        });
        return attachments;
    } catch (error: unknown) {
        console.log("Error in getAllAttachment db operation");
        throw error;
    }
};

export const deleteSelectedAttachments = async (attachmentIds: number[]) => {
    try {
        const attachmentRepository = AppDataSource.getRepository(AttachmentsEntity);
        await attachmentRepository.delete({ id: In(attachmentIds) });
    } catch (error: unknown) {
        console.log("Error in deleteAttachment db operation");
        throw error;
    }
};

export const getParticularAttachment = async (attachmentId: number) => {
    try {
        const attachmentRepository = AppDataSource.getRepository(AttachmentsEntity);
        return await attachmentRepository.findOne({ where: { id: attachmentId } });
    } catch (error: unknown) {
        console.log("Error in getParticularAttachment db operation");
        throw error;
    }
};

export const getAllAttachmentsForDeletion = async (taskId: number): Promise<string[]> => {
    try {
        const attachmentRepository = AppDataSource.getRepository(AttachmentsEntity);
        const qb = attachmentRepository.createQueryBuilder("attachment");
        return (
            await qb
                .select("attachment.key", "key")
                .where("attachment.task.id = :taskId", { taskId })
                .getRawMany()
        ).map((idObject: { key: string }) => idObject.key);
    } catch (error: unknown) {
        console.log("Error in getAllAttachmentsForDeletion db operation");
        throw error;
    }
};
