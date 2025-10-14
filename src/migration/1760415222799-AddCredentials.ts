import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddCredentials1760415222799 implements MigrationInterface {
    name = "AddCredentials1760415222799";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "name" TO "userName"`);
        await queryRunner.query(
            `CREATE TABLE "credentials" ("id" SERIAL NOT NULL, "phoneNumber" character varying NOT NULL, "password" character varying NOT NULL, CONSTRAINT "UQ_ef0ed38b0ed5d99cfecc65eb754" UNIQUE ("phoneNumber"), CONSTRAINT "PK_1e38bc43be6697cdda548ad27a6" PRIMARY KEY ("id"))`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "credentials"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "userName" TO "name"`);
    }
}
