import type { MigrationInterface, QueryRunner } from "typeorm";

export class ChangedCreatedDateFromNullToNotNull1760507524682 implements MigrationInterface {
    name = "ChangedCreatedDateFromNullToNotNull1760507524682";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "createdDate" SET NOT NULL`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "task_entity" ALTER COLUMN "createdDate" DROP NOT NULL`,
        );
    }
}
