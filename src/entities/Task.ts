import {
    Entity,
    Column,
    ManyToOne,
    PrimaryGeneratedColumn,
    OneToMany,
    CreateDateColumn,
} from "typeorm";
import { UserEntity } from "./User";
import { AttachmentsEntity } from "./Attachments";

@Entity()
export class TaskEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", nullable: false })
    name!: string;

    @Column({ type: "varchar", nullable: true })
    description!: string | null;

    @Column({ type: "varchar", nullable: false, default: "pending" })
    status!: string;

    @CreateDateColumn({ type: "timestamp", nullable: false })
    createdDate!: Date;

    @Column({ type: "timestamp", nullable: true })
    startedDate!: Date;

    @Column({ type: "timestamp", nullable: true })
    completedDate!: Date;

    @Column({ type: "int", nullable: true, default: null })
    parentTaskId!: number | null;

    @ManyToOne(() => TaskEntity, { onDelete: "CASCADE" })
    parentTask!: TaskEntity | null;

    @ManyToOne(() => UserEntity, { onDelete: "CASCADE" })
    user!: UserEntity;

    @OneToMany(() => AttachmentsEntity, (attachment) => attachment.task)
    attachments!: AttachmentsEntity[];
}
