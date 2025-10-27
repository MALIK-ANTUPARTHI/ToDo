import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddedNotificationAndToken1761063603490 implements MigrationInterface {
    name = "AddedNotificationAndToken1761063603490";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "fcm_token_entity" ("id" SERIAL NOT NULL, "token" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" integer, CONSTRAINT "PK_56880b728e2585e6bb8ac4a929a" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `CREATE TABLE "notification_entity" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "body" text NOT NULL, "read" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" integer, CONSTRAINT "PK_112676de71a3a708b914daed289" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `ALTER TABLE "fcm_token_entity" ADD CONSTRAINT "FK_2292525c3922d5506c4e2f1afe9" FOREIGN KEY ("userId") REFERENCES "user_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
        await queryRunner.query(
            `ALTER TABLE "notification_entity" ADD CONSTRAINT "FK_dd9edd17abec9f32798a1f1e22d" FOREIGN KEY ("userId") REFERENCES "user_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "notification_entity" DROP CONSTRAINT "FK_dd9edd17abec9f32798a1f1e22d"`,
        );
        await queryRunner.query(
            `ALTER TABLE "fcm_token_entity" DROP CONSTRAINT "FK_2292525c3922d5506c4e2f1afe9"`,
        );
        await queryRunner.query(`DROP TABLE "notification_entity"`);
        await queryRunner.query(`DROP TABLE "fcm_token_entity"`);
    }
}
