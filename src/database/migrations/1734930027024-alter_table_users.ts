import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableUsers1734930027024 implements MigrationInterface {
    name = 'AlterTableUsers1734930027024'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "kycStatus"`);
        await queryRunner.query(`CREATE TYPE "public"."users_kycstatus_enum" AS ENUM('pending', 'verified')`);
        await queryRunner.query(`ALTER TABLE "users" ADD "kycStatus" "public"."users_kycstatus_enum" NOT NULL DEFAULT 'pending'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "kycStatus"`);
        await queryRunner.query(`DROP TYPE "public"."users_kycstatus_enum"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "kycStatus" character varying DEFAULT 'pending'`);
    }

}
