import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { UserEntity } from "@entities/User";
import { TaskEntity } from "@entities/Task";
import { CredentialsEntity } from "@entities/Credentials";
import { AttachmentsEntity } from "@entities/Attachments";
import { NotificationEntity } from "@entities/Notification";
import { FcmTokenEntity } from "@entities/Token";

dotenv.config();

export const AppDataSource: DataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT!),
    username: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    synchronize: false,
    logging: false,
    migrations: ["src/migration/*.{ts,js}"],
    entities: [
        UserEntity,
        TaskEntity,
        CredentialsEntity,
        AttachmentsEntity,
        NotificationEntity,
        FcmTokenEntity,
    ],
});
