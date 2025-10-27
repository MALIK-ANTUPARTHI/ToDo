import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddedSNS1761552287823 implements MigrationInterface {
    name = "AddedSNS1761552287823";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "fcm_token_entity" ADD "snsEndPointArn" character varying NOT NULL`,
        );
        await queryRunner.query(`ALTER TABLE "fcm_token_entity" ALTER COLUMN "token" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "fcm_token_entity" ALTER COLUMN "token" DROP NOT NULL`,
        );
        await queryRunner.query(`ALTER TABLE "fcm_token_entity" DROP COLUMN "snsEndPointArn"`);
    }
}
