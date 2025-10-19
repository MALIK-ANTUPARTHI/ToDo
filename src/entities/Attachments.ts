import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TaskEntity } from "./Task";

@Entity()
export class AttachmentsEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", nullable: false })
    fileName!: string;

    @Column({ type: "varchar", nullable: false })
    fileType!: string;

    @Column({ type: "varchar", nullable: false })
    key!: string;

    @Column({ type: "varchar", nullable: false })
    s3Url!: string;

    @CreateDateColumn({ type: "timestamp", nullable: false })
    uploadedDate!: Date;

    @ManyToOne(() => TaskEntity, (task) => task.attachments, { onDelete: "CASCADE" })
    task!: TaskEntity;
}
