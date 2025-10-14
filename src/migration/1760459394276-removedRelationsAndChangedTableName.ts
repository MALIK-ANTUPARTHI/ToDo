import type { MigrationInterface, QueryRunner } from "typeorm";

export class RemovedRelationsAndChangedTableName1760459394276 implements MigrationInterface {
    name = "RemovedRelationsAndChangedTableName1760459394276";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "task_entity" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" character varying NOT NULL, "userId" integer, CONSTRAINT "PK_0385ca690d1697cdf7ff1ed3c2f" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `CREATE TABLE "user_entity" ("id" SERIAL NOT NULL, "userName" character varying NOT NULL, CONSTRAINT "PK_b54f8ea623b17094db7667d8206" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `CREATE TABLE "credentials_entity" ("id" SERIAL NOT NULL, "phoneNumber" character varying NOT NULL, "password" character varying NOT NULL, "userId" integer, CONSTRAINT "UQ_240fc3c87c933e64c22d7484c1b" UNIQUE ("phoneNumber"), CONSTRAINT "REL_6fbada11540cea48128af8fb0a" UNIQUE ("userId"), CONSTRAINT "PK_814c3d3c36e8a27fa8edb761b0e" PRIMARY KEY ("id"))`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" ADD CONSTRAINT "FK_2621bebd84d2624da37a34797fc" FOREIGN KEY ("userId") REFERENCES "user_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
        await queryRunner.query(
            `ALTER TABLE "credentials_entity" ADD CONSTRAINT "FK_6fbada11540cea48128af8fb0a7" FOREIGN KEY ("userId") REFERENCES "user_entity"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "credentials_entity" DROP CONSTRAINT "FK_6fbada11540cea48128af8fb0a7"`,
        );
        await queryRunner.query(
            `ALTER TABLE "task_entity" DROP CONSTRAINT "FK_2621bebd84d2624da37a34797fc"`,
        );
        await queryRunner.query(`DROP TABLE "credentials_entity"`);
        await queryRunner.query(`DROP TABLE "user_entity"`);
        await queryRunner.query(`DROP TABLE "task_entity"`);
    }
}
