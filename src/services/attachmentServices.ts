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
    try {
        for await (const file of files) {
            try {
                const fileBuffer: Buffer<ArrayBufferLike> = await file.toBuffer();
                const maxFileSize: number = Number(process.env.MAX_FILE_SIZE!);

                if (fileBuffer.length > maxFileSize * 1024 * 1024) {
                    throw new FileSizeExceedsError(`file must be less than ${maxFileSize} MB `);
                }

                const fileName: string = file.filename;
                const contentType: string = file.mimetype;
                const s3Url: string = await uploadAttachmentS3Service(
                    userId,
                    taskId,
                    fileBuffer,
                    fileName,
                    contentType,
                );
                const attachment: AttachmentsEntity = await addAttachment(
                    fileName,
                    contentType,
                    s3Url,
                    taskId,
                );
                const accessUrl = await getAllAttachmentsPreSignedUrls(s3Url);
                const attachmentInfo: AttachmentInterface = { ...attachment, accessUrl };
                uploadedFiles.push(attachmentInfo);
            } catch (error) {
                // if(error instanceof Error && error.message === "request file too large"){
                //     errors.push(`Error in ${file.filename} file: File must be less than 40 mb`)
                // }
                if (error instanceof FileSizeExceedsError) {
                    errors.push(`Error in ${file.filename} file: ${error.message}`);
                } else if (error instanceof FileAlreadyExistsError) {
                    errors.push(`Error in ${file.filename} file: ${error.message}`);
                } else {
                    console.error("Unexpected error while uploading file:", file.filename, error);
                    errors.push(
                        `Unexpected error in ${file.filename}: ${(error as Error).message || "Unknown error"}`,
                    );
                    break;
                }
            }
        }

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
