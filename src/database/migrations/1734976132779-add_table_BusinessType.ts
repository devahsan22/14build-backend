import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTableBusinessType1734976132779 implements MigrationInterface {
    name = 'AddTableBusinessType1734976132779'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "business_type" ("id" SERIAL NOT NULL, "businessName" character varying NOT NULL, "createdById" integer, CONSTRAINT "PK_dcc57dda934350221e1ff807bfa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "business_type" ADD CONSTRAINT "FK_8e8e566f5b244631d5ce089d803" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "business_type" DROP CONSTRAINT "FK_8e8e566f5b244631d5ce089d803"`);
        await queryRunner.query(`DROP TABLE "business_type"`);
    }

}
