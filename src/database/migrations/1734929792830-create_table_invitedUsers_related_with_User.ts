import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableInvitedUsersRelatedWithUser1734929792830 implements MigrationInterface {
    name = 'CreateTableInvitedUsersRelatedWithUser1734929792830'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."invitedUsers_invitationstatus_enum" AS ENUM('pending', 'accepted')`);
        await queryRunner.query(`CREATE TABLE "invitedUsers" ("id" SERIAL NOT NULL, "email" character varying NOT NULL, "role" character varying NOT NULL, "category" character varying NOT NULL, "project" character varying NOT NULL, "invitationToken" character varying NOT NULL, "invitationStatus" "public"."invitedUsers_invitationstatus_enum" NOT NULL DEFAULT 'pending', "invitedById" integer, CONSTRAINT "PK_b840ede0a8cbab0bb4a9d4df93c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "FK_cbb0dae65e31f55397c15e55d1f" FOREIGN KEY ("invitedById") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "FK_cbb0dae65e31f55397c15e55d1f"`);
        await queryRunner.query(`DROP TABLE "invitedUsers"`);
        await queryRunner.query(`DROP TYPE "public"."invitedUsers_invitationstatus_enum"`);
    }

}
