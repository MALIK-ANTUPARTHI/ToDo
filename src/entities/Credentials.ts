import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./User";

@Entity()
export class CredentialsEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", unique: true, nullable: false })
    phoneNumber!: string;

    @Column({ type: "varchar", nullable: false })
    password!: string;

    @OneToOne(() => UserEntity, { onDelete: "CASCADE" })
    @JoinColumn()
    user!: UserEntity;
}
