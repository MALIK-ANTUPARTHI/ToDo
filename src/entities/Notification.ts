import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from "typeorm";
import { UserEntity } from "./User";

@Entity()
export class NotificationEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => UserEntity, (user) => user.notifications, { onDelete: "CASCADE" })
    user!: UserEntity;

    @Column({ type: "varchar", nullable: false })
    title!: string;

    @Column({ type: "text", nullable: false })
    body!: string;

    @Column({ type: "boolean", default: false })
    read!: boolean;

    @CreateDateColumn({ type: "timestamp", nullable: false })
    createdAt!: Date;
}
