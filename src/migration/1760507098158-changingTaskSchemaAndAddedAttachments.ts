import type { MigrationInterface, QueryRunner } from "typeorm";

export class ChangingTaskSchemaAndAddedAttachments1760507098158 implements MigrationInterface {
    name = "ChangingTaskSchemaAndAddedAttachments1760507098158";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "attachments_entity" ("id" SERIAL NOT NULL, "fileName" character varying NOT NULL, "fileType" character varying NOT NULL, "s3Url" character varying NOT NULL, "uploadedDate" TIMESTAMP NOT NULL, "taskId" integer, CONSTRAINT "PK_f627d55b75ca1d0c0012a4a93a0" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" ADD "status" character varying NOT NULL DEFAULT 'pending'`,
        );
        await queryRunner.query(`ALTER TABLE "task_entity" ADD "createdDate" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "task_entity" ADD "startedDate" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "task_entity" ADD "completedDate" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "task_entity" ADD "parentTaskId" integer`);
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "description" DROP NOT NULL`,
        );
        await queryRunner.query(
            `ALTER TABLE "attachments_entity" ADD CONSTRAINT "FK_dd980a67227149821d7d36680df" FOREIGN KEY ("taskId") REFERENCES "task_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "attachments_entity" DROP CONSTRAINT "FK_dd980a67227149821d7d36680df"`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "description" SET NOT NULL`,
        );
        await queryRunner.query(`ALTER TABLE "task_entity" DROP COLUMN "parentTaskId"`);
        await queryRunner.query(`ALTER TABLE "task_entity" DROP COLUMN "completedDate"`);
        await queryRunner.query(`ALTER TABLE "task_entity" DROP COLUMN "startedDate"`);
        await queryRunner.query(`ALTER TABLE "task_entity" DROP COLUMN "createdDate"`);
        await queryRunner.query(`ALTER TABLE "task_entity" DROP COLUMN "status"`);
        await queryRunner.query(`DROP TABLE "attachments_entity"`);
    }
}
