import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddedManyToOneRelationInTasks1760902332638 implements MigrationInterface {
    name = "AddedManyToOneRelationInTasks1760902332638";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "attachments_entity" ADD "key" character varying NOT NULL`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" ADD CONSTRAINT "FK_2f5f60796082214af1a864da702" FOREIGN KEY ("parentTaskId") REFERENCES "task_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "task_entity" DROP CONSTRAINT "FK_2f5f60796082214af1a864da702"`,
        );
        await queryRunner.query(`ALTER TABLE "attachments_entity" DROP COLUMN "key"`);
    }
}
