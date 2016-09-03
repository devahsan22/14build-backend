import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTablesInvitedUsersUsers1735017271763 implements MigrationInterface {
    name = 'AlterTablesInvitedUsersUsers1735017271763'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_bea78660ab9f28769a87e0e9944" UNIQUE ("userId")`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_bea78660ab9f28769a87e0e9944" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_bea78660ab9f28769a87e0e9944"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_bea78660ab9f28769a87e0e9944"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP COLUMN "userId"`);
    }

}
