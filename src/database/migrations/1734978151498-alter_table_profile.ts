import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableProfile1734978151498 implements MigrationInterface {
    name = 'AlterTableProfile1734978151498'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME COLUMN "businessType" TO "businessTypeId"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP COLUMN "businessTypeId"`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD "businessTypeId" integer`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD CONSTRAINT "UQ_899088b970e37267c00b33aeb94" UNIQUE ("businessTypeId")`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD CONSTRAINT "FK_899088b970e37267c00b33aeb94" FOREIGN KEY ("businessTypeId") REFERENCES "business_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "userProfile" DROP CONSTRAINT "FK_899088b970e37267c00b33aeb94"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP CONSTRAINT "UQ_899088b970e37267c00b33aeb94"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP COLUMN "businessTypeId"`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD "businessTypeId" character varying`);
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME COLUMN "businessTypeId" TO "businessType"`);
    }

}
