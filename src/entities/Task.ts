import { Entity, Column, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./User";

@Entity()
export class TaskEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar" })
    description!: string;

    @ManyToOne(() => UserEntity, { onDelete: "CASCADE" })
    user!: UserEntity;
}
