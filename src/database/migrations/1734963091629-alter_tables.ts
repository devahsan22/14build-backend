import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTables1734963091629 implements MigrationInterface {
    name = 'AlterTables1734963091629'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "role"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "category"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "project"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "roleId" integer`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_feb87ba6ed1c5e1eb81cf4b7496" UNIQUE ("roleId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "categoryId" integer`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_ceb87d9f5ae14e417477ec321ae" UNIQUE ("categoryId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "projectId" integer`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_e1b735fa15be0d1fe1726d25fe2" UNIQUE ("projectId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_e1b735fa15be0d1fe1726d25fe2"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "projectId"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_ceb87d9f5ae14e417477ec321ae"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "categoryId"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_feb87ba6ed1c5e1eb81cf4b7496"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "roleId"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "project" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "category" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "role" character varying NOT NULL`);
    }

}
