import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddedCreateDateColumn1760529789183 implements MigrationInterface {
    name = "AddedCreateDateColumn1760529789183";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "attachments_entity" ALTER COLUMN "uploadedDate" SET DEFAULT now()`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "createdDate" SET DEFAULT now()`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "createdDate" DROP DEFAULT`,
        );
        await queryRunner.query(
            `ALTER TABLE "attachments_entity" ALTER COLUMN "uploadedDate" DROP DEFAULT`,
        );
    }
}
