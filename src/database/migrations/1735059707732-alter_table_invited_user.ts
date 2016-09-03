import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableInvitedUser1735059707732 implements MigrationInterface {
    name = 'AlterTableInvitedUser1735059707732'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_feb87ba6ed1c5e1eb81cf4b7496"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_ceb87d9f5ae14e417477ec321ae"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_e1b735fa15be0d1fe1726d25fe2"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_2b4e57f99267a54d1688693a7e8"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8" FOREIGN KEY ("businessType_id") REFERENCES "business_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_2b4e57f99267a54d1688693a7e8" UNIQUE ("businessType_id")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_e1b735fa15be0d1fe1726d25fe2" UNIQUE ("projectId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_ceb87d9f5ae14e417477ec321ae" UNIQUE ("categoryId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_feb87ba6ed1c5e1eb81cf4b7496" UNIQUE ("roleId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8" FOREIGN KEY ("businessType_id") REFERENCES "business_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_e1b735fa15be0d1fe1726d25fe2" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_ceb87d9f5ae14e417477ec321ae" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_feb87ba6ed1c5e1eb81cf4b7496" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
