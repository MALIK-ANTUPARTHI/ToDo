import { Entity, Column, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Task } from "./Task";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar" })
    userName!: string;

    @OneToMany(() => Task, (task) => task.user)
    tasks!: Task[];
}
