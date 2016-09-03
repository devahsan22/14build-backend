import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableInvitedUser1735191393351 implements MigrationInterface {
    name = 'AlterTableInvitedUser1735191393351'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user_networks" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "initiator_id" integer, "receiver_id" integer, "category_id" integer NOT NULL, CONSTRAINT "PK_275dcf81bd134cf77ebf6290665" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "user_networks" ADD CONSTRAINT "FK_46ca8078e8c9d7c0256745c2b9c" FOREIGN KEY ("initiator_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_networks" ADD CONSTRAINT "FK_7a4f58dd4ff363829613f14f4d5" FOREIGN KEY ("receiver_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_networks" ADD CONSTRAINT "FK_ad2947a027fabed5e4557762da8" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_networks" DROP CONSTRAINT "FK_ad2947a027fabed5e4557762da8"`);
        await queryRunner.query(`ALTER TABLE "user_networks" DROP CONSTRAINT "FK_7a4f58dd4ff363829613f14f4d5"`);
        await queryRunner.query(`ALTER TABLE "user_networks" DROP CONSTRAINT "FK_46ca8078e8c9d7c0256745c2b9c"`);
        await queryRunner.query(`DROP TABLE "user_networks"`);
    }

}
