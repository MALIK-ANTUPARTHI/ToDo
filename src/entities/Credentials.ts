import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Credentials {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", unique: true, nullable: false })
    phoneNumber!: string;

    @Column({ type: "varchar", nullable: false })
    password!: string;

    @OneToOne(() => User, { onDelete: "CASCADE" })
    @JoinColumn()
    user!: User;
}
