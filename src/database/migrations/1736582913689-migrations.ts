import { MigrationInterface, QueryRunner } from "typeorm";

export class Migrations1736582913689 implements MigrationInterface {
    name = 'Migrations1736582913689'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."kyc_kyctype_enum" AS ENUM('individual', 'business')`);
        await queryRunner.query(`CREATE TYPE "public"."kyc_idtype_enum" AS ENUM('passport', 'drivers_license', 'national_id')`);
        await queryRunner.query(`CREATE TYPE "public"."kyc_businesstype_enum" AS ENUM('sole_trader', 'partnership', 'limited_company', 'trust')`);
        await queryRunner.query(`CREATE TABLE "kyc" ("id" SERIAL NOT NULL, "kycType" "public"."kyc_kyctype_enum", "fullName" character varying, "dateOfBirth" character varying, "residentialAddress" character varying, "idType" "public"."kyc_idtype_enum", "idDoc" character varying, "idNumber" character varying, "companyName" character varying, "NZBN" character varying, "directorFullName" character varying, "businessType" "public"."kyc_businesstype_enum", "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_84ab2e81ea9700d29dda719f3be" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "soqBids" ADD "jobId" integer`);
        await queryRunner.query(`ALTER TABLE "users" ADD "kycId" integer`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_8d7891ecc41ac3858a5f477afc7" UNIQUE ("kycId")`);
        await queryRunner.query(`ALTER TABLE "soqBids" ADD CONSTRAINT "FK_becf79c6fd0a59d43c8ade855d2" FOREIGN KEY ("jobId") REFERENCES "jobs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_8d7891ecc41ac3858a5f477afc7" FOREIGN KEY ("kycId") REFERENCES "kyc"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_8d7891ecc41ac3858a5f477afc7"`);
        await queryRunner.query(`ALTER TABLE "soqBids" DROP CONSTRAINT "FK_becf79c6fd0a59d43c8ade855d2"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_8d7891ecc41ac3858a5f477afc7"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "kycId"`);
        await queryRunner.query(`ALTER TABLE "soqBids" DROP COLUMN "jobId"`);
        await queryRunner.query(`DROP TABLE "kyc"`);
        await queryRunner.query(`DROP TYPE "public"."kyc_businesstype_enum"`);
        await queryRunner.query(`DROP TYPE "public"."kyc_idtype_enum"`);
        await queryRunner.query(`DROP TYPE "public"."kyc_kyctype_enum"`);
    }

}
