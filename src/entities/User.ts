import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { FcmTokenEntity } from "./Token";
import { NotificationEntity } from "./Notification";
@Entity()
export class UserEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", nullable: false })
    userName!: string;

    @OneToMany(() => FcmTokenEntity, (fcmToken) => fcmToken.user)
    fcmToken!: FcmTokenEntity;

    @OneToMany(() => NotificationEntity, (notification) => notification.user)
    notifications!: NotificationEntity[];
}
