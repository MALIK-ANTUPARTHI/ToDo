import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./User";

@Entity()
export class FcmTokenEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", nullable: false })
    token!: string;

    @Column({ type: "varchar", nullable: false })
    snsEndPointArn!: string;

    @ManyToOne(() => UserEntity, (user) => user.fcmToken, { onDelete: "CASCADE" })
    user!: UserEntity;

    @CreateDateColumn({ type: "timestamp", nullable: false })
    createdAt!: Date;
}
