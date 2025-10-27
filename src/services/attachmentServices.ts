import type { MultipartFile } from "@fastify/multipart";
import {
    deleteSelectedAttachmentsS3Service,
    getAllAttachmentsPreSignedUrls,
    uploadAttachmentS3Service,
} from "./s3Services";
import {
    addAttachment,
    deleteSelectedAttachments,
    getAllAttachments,
} from "@repositories/attachmentRepository";
import type { AttachmentInterface } from "@utilities/interfaces";
import { FileAlreadyExistsError, FileSizeExceedsError } from "@errors/customErrors";
import type { AttachmentsEntity } from "@entities/Attachments";

export const addAttachmentService = async (
    files: AsyncIterableIterator<MultipartFile>,
    taskId: number,
    userId: number,
) => {
    const uploadedFiles: AttachmentInterface[] = [];
    const errors: string[] = [];
    const maxFileSize = Number(process.env.MAX_FILE_SIZE!) * 1024 * 1024; // bytes
    try {
        const filePromises: Promise<void>[] = [];

        for await (const file of files) {
            filePromises.push(
                (async () => {
                    try {
                        const buffer = await file.toBuffer();

                        if (buffer.length > maxFileSize) {
                            throw new FileSizeExceedsError(
                                `File must be less than ${process.env.MAX_FILE_SIZE} MB`,
                            );
                        }

                        const { filename, mimetype } = file;

                        const s3Url = await uploadAttachmentS3Service(
                            userId,
                            taskId,
                            buffer,
                            filename,
                            mimetype,
                        );

                        const [attachment, accessUrl] = await Promise.all([
                            addAttachment(filename, mimetype, s3Url, taskId),
                            getAllAttachmentsPreSignedUrls(s3Url),
                        ]);

                        uploadedFiles.push({ ...attachment, accessUrl });
                    } catch (err) {
                        if (
                            err instanceof FileSizeExceedsError ||
                            err instanceof FileAlreadyExistsError
                        ) {
                            errors.push(`Error in ${file.filename}: ${err.message}`);
                        } else {
                            console.error("Unexpected error while uploading:", file.filename, err);
                            errors.push(
                                `Unexpected error in ${file.filename}: ${(err as Error).message || "Unknown error"}`,
                            );
                        }
                    }
                })(),
            );
        }

        await Promise.all(filePromises);

        return { uploadedFiles, errors };
    } catch (error: unknown) {
        console.log("Error in addAttachmentService", error);
        return { uploadedFiles, errors };
    }
};

// export const getAllAttachmentService = async(taskId: number) :  Promise<AttachmentInterface[]> => {
//     try{
//         const attachments = await getAllAttachments(taskId)
//         //console.log(attachments)
//         const files = await Promise.all(
//             attachments.map(async (attachment) => {
//                 const url = new URL(attachment.s3Url);
//                 const objectKey = url.pathname.slice(1);
//                 //console.log("object key : ", objectKey)
//                 const decodedKey = decodeURIComponent(objectKey);
//                 const fileBuffer = await getAllAttachmentsS3Service(decodedKey);
//                 const attachmentInfo : AttachmentInterface = {
//                     id: attachment.id,
//                     fileName: attachment.fileName,
//                     fileType: attachment.fileType,
//                     s3Url: attachment.s3Url,
//                     base64: fileBuffer.toString("base64")
//                 }
//                 // console.log(attachmentInfo)
//                 return attachmentInfo;
//             })
//         );
//         return files;
//     }
//     catch(error : unknown){
//         console.log("Error in getAllAttachmentService");
//         throw error;
//     }
// }

export const getAllAttachmentUrlService = async (
    taskId: number,
): Promise<AttachmentInterface[]> => {
    try {
        const attachments = await getAllAttachments(taskId);
        //console.log(attachments)
        const files = await Promise.all(
            attachments.map(async (attachment) => {
                const accessUrl = await getAllAttachmentsPreSignedUrls(attachment.s3Url);
                const attachmentInfo: AttachmentInterface = {
                    id: attachment.id,
                    fileName: attachment.fileName,
                    fileType: attachment.fileType,
                    uploadedDate: attachment.uploadedDate,
                    key: attachment.key,
                    s3Url: attachment.s3Url,
                    accessUrl,
                };
                return attachmentInfo;
            }),
        );
        return files;
    } catch (error: unknown) {
        console.log("Error in getAllAttachmentService");
        throw error;
    }
};

export const deleteSelectedAttachmentsService = async (
    attachments: Partial<AttachmentsEntity>[],
): Promise<void> => {
    try {
        const attachmentIds: number[] = attachments.map((attachment) => attachment.id!);
        const keys: string[] = attachments.map((attachment) => attachment.key!);

        await deleteSelectedAttachmentsS3Service(keys);
        await deleteSelectedAttachments(attachmentIds);
    } catch (error: unknown) {
        console.log("Error in deleteAttachmentByIdService");
        throw error;
    }
};
