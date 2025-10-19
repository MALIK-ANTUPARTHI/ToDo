import {
    HeadObjectCommand,
    S3ServiceException,
    S3Client,
    PutObjectCommand,
    DeleteObjectsCommand,
    GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
//import { Readable } from "stream";
import dotenv from "dotenv";
import { S3_Access } from "@utilities/objects";
import { FileAlreadyExistsError } from "@errors/customErrors";

dotenv.config();

const s3 = new S3Client({
    region: process.env.AWS_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME!;

export async function checkIfKeyExists(key: string): Promise<boolean> {
    try {
        await s3.send(new HeadObjectCommand({ Bucket: BUCKET_NAME, Key: key }));
        return true;
    } catch (error: unknown) {
        if (error instanceof S3ServiceException) {
            if (error.name === "NotFound") {
                return false;
            }

            throw error;
        } else {
            throw error;
        }
    }
}

export async function uploadAttachmentS3Service(
    userId: number,
    taskId: number,
    fileBuffer: Buffer<ArrayBufferLike>,
    fileName: string,
    contentType: string,
): Promise<string> {
    try {
        const key: string = `user-${userId}/task-${taskId}/${fileName}`;

        const isKeyExists = await checkIfKeyExists(key);

        if (isKeyExists) {
            throw new FileAlreadyExistsError("A file with same name exists for this task");
        }

        const command: PutObjectCommand = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: key,
            Body: fileBuffer,
            ContentType: contentType,
        });
        await s3.send(command);
        return `https://${BUCKET_NAME}.s3.amazonaws.com/${key}`;
    } catch (error: unknown) {
        console.log("Error encountered in uploadAttachmentS3Service");
        throw error;
    }
}

// export async function getAllAttachmentsS3Service(objectKey: string): Promise<Buffer> {
//     try{
//         const command : GetObjectCommand = new GetObjectCommand({
//             Bucket: BUCKET_NAME,
//             Key: objectKey
//         });

//         const response : GetObjectCommandOutput = await s3.send(command);
//         //console.log("response: ", response)
//         //response with metadata + stream in Body

//         const stream : Readable = response.Body as Readable;
//         //console.log("stream: ", stream)
//         //We r type casting into Readable stream object so that TS can understand

//         const chunks: Buffer<ArrayBufferLike>[] = [];
//         for await (const chunk of stream) {
//             chunks.push(Buffer.from(chunk));
//         }
//         //console.log("chunks: ",chunks)
//         //stream is a "Readable stream", which means the data comes in small pieces.
//         //so, we r iteration over all the piece of datas(chunks) and converting them into Node.js Buffer.

//         return Buffer.concat(chunks);
//         //merges all the buffers into a single one.
//     }
//     catch(error : unknown){
//         console.log("Error encountered in getAttachmentFileS3Service");
//         throw error;
//     }
// }

export async function getAllAttachmentsPreSignedUrls(s3Url: string): Promise<string> {
    try {
        const url = new URL(s3Url);
        const objectKey = url.pathname.slice(1);
        const command: GetObjectCommand = new GetObjectCommand({
            Bucket: BUCKET_NAME,
            Key: objectKey,
        });
        const accessUrl: string = await getSignedUrl(s3, command, {
            expiresIn: S3_Access.EXPIRES_IN_SEC,
        });
        return accessUrl;
    } catch (error: unknown) {
        console.log("Error encountered in getAllAttachmentsPreSignedUrls");
        throw error;
    }
}

export async function deleteSelectedAttachmentsS3Service(keys: string[]) {
    if (!keys || keys.length === 0) {
        return;
    }

    try {
        const status = await s3.send(
            new DeleteObjectsCommand({
                Bucket: BUCKET_NAME,
                Delete: {
                    Objects: keys.map((key) => ({ Key: key })),
                },
            }),
        );
        console.log("status : ", status);
    } catch (error: unknown) {
        console.error("Error encountered in deleteSelectedAttachments");
        throw error;
    }
}
