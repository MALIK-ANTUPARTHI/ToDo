import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddOneToOneFromCredentialsToUser1760419073541 implements MigrationInterface {
    name = "AddOneToOneFromCredentialsToUser1760419073541";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "credentials" ADD "userId" integer`);
        await queryRunner.query(
            `ALTER TABLE "credentials" ADD CONSTRAINT "UQ_8d3a07b8e994962efe57ebd0f20" UNIQUE ("userId")`,
        );
        await queryRunner.query(
            `ALTER TABLE "credentials" ADD CONSTRAINT "FK_8d3a07b8e994962efe57ebd0f20" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "credentials" DROP CONSTRAINT "FK_8d3a07b8e994962efe57ebd0f20"`,
        );
        await queryRunner.query(
            `ALTER TABLE "credentials" DROP CONSTRAINT "UQ_8d3a07b8e994962efe57ebd0f20"`,
        );
        await queryRunner.query(`ALTER TABLE "credentials" DROP COLUMN "userId"`);
    }
}
