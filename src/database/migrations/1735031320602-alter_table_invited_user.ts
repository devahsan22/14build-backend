import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableInvitedUser1735031320602 implements MigrationInterface {
    name = 'AlterTableInvitedUser1735031320602'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "businessType_id" integer`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_2b4e57f99267a54d1688693a7e8" UNIQUE ("businessType_id")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8" FOREIGN KEY ("businessType_id") REFERENCES "business_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_2b4e57f99267a54d1688693a7e8"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_2b4e57f99267a54d1688693a7e8"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "businessType_id"`);
    }

}
