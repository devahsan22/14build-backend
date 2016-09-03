import { MigrationInterface, QueryRunner } from "typeorm";

export class SoqViewer1736016754361 implements MigrationInterface {
    name = 'SoqViewer1736016754361'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "materialAttachments" ("id" SERIAL NOT NULL, "attachment" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "materialId" integer NOT NULL, CONSTRAINT "PK_424050a01ac0ee4f84a530ee3dc" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "bidMaterialAttachments" ("id" SERIAL NOT NULL, "attachment" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "materialId" integer NOT NULL, CONSTRAINT "PK_4e5466bbccdafa58fb292972489" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "bidLaborNotes" ("id" SERIAL NOT NULL, "note" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "laborId" integer NOT NULL, CONSTRAINT "PK_00f539a7fc93bcada82f4486c7d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "bidLabor" ("id" SERIAL NOT NULL, "bidderStaff" integer NOT NULL, "bidderHours" integer NOT NULL, "hourlyRate" numeric NOT NULL, "totalCost" double precision NOT NULL, "jobLabourId" integer NOT NULL, "bidId" integer NOT NULL, CONSTRAINT "REL_c5932381ed820c1758db7d308a" UNIQUE ("jobLabourId"), CONSTRAINT "PK_5d2aacb7c7598f603a129c63646" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "supportingDocuments" ("id" SERIAL NOT NULL, "document" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "bidId" integer NOT NULL, CONSTRAINT "PK_f2910b4eb749c1bd369b37b7262" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "soqBids" ("id" SERIAL NOT NULL, "totalMaterialCost" double precision NOT NULL DEFAULT '0', "totalLaborCost" double precision NOT NULL DEFAULT '0', "totalBid" double precision NOT NULL DEFAULT '0', "tenderNotes" text, "startDate" TIMESTAMP NOT NULL, "endDate" TIMESTAMP NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "createdById" integer NOT NULL, CONSTRAINT "PK_df21ecba3014aa4871d8780b636" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "soqBidMaterials" ("id" SERIAL NOT NULL, "bidderQuantity" integer, "unitRate" double precision NOT NULL, "totalCost" double precision NOT NULL, "productLink" character varying NOT NULL, "jobMaterialId" integer NOT NULL, "bidId" integer NOT NULL, CONSTRAINT "REL_2476914fb8418433a3ba9d768a" UNIQUE ("jobMaterialId"), CONSTRAINT "PK_d16705b148133d65f35f5eef906" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "materialAttachments" ADD CONSTRAINT "FK_a61baf64ab2200aef3e42f3aaf6" FOREIGN KEY ("materialId") REFERENCES "soqJobMaterials"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bidMaterialAttachments" ADD CONSTRAINT "FK_9a617bccf20c764411b03dfe548" FOREIGN KEY ("materialId") REFERENCES "soqBidMaterials"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bidLaborNotes" ADD CONSTRAINT "FK_04b8a684004630cd50524da6911" FOREIGN KEY ("laborId") REFERENCES "bidLabor"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bidLabor" ADD CONSTRAINT "FK_c5932381ed820c1758db7d308a0" FOREIGN KEY ("jobLabourId") REFERENCES "labor"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bidLabor" ADD CONSTRAINT "FK_c716585f3fa55ea07a0bdf907d6" FOREIGN KEY ("bidId") REFERENCES "soqBids"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "supportingDocuments" ADD CONSTRAINT "FK_7f5f2fbfef7e4187510dbdaa9fa" FOREIGN KEY ("bidId") REFERENCES "soqBids"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "soqBids" ADD CONSTRAINT "FK_04cba1643e9874edbd0811e9628" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "soqBidMaterials" ADD CONSTRAINT "FK_2476914fb8418433a3ba9d768a2" FOREIGN KEY ("jobMaterialId") REFERENCES "soqJobMaterials"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "soqBidMaterials" ADD CONSTRAINT "FK_f22ad73b60cb04f9f8c67f7fb03" FOREIGN KEY ("bidId") REFERENCES "soqBids"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "soqBidMaterials" DROP CONSTRAINT "FK_f22ad73b60cb04f9f8c67f7fb03"`);
        await queryRunner.query(`ALTER TABLE "soqBidMaterials" DROP CONSTRAINT "FK_2476914fb8418433a3ba9d768a2"`);
        await queryRunner.query(`ALTER TABLE "soqBids" DROP CONSTRAINT "FK_04cba1643e9874edbd0811e9628"`);
        await queryRunner.query(`ALTER TABLE "supportingDocuments" DROP CONSTRAINT "FK_7f5f2fbfef7e4187510dbdaa9fa"`);
        await queryRunner.query(`ALTER TABLE "bidLabor" DROP CONSTRAINT "FK_c716585f3fa55ea07a0bdf907d6"`);
        await queryRunner.query(`ALTER TABLE "bidLabor" DROP CONSTRAINT "FK_c5932381ed820c1758db7d308a0"`);
        await queryRunner.query(`ALTER TABLE "bidLaborNotes" DROP CONSTRAINT "FK_04b8a684004630cd50524da6911"`);
        await queryRunner.query(`ALTER TABLE "bidMaterialAttachments" DROP CONSTRAINT "FK_9a617bccf20c764411b03dfe548"`);
        await queryRunner.query(`ALTER TABLE "materialAttachments" DROP CONSTRAINT "FK_a61baf64ab2200aef3e42f3aaf6"`);
        await queryRunner.query(`DROP TABLE "soqBidMaterials"`);
        await queryRunner.query(`DROP TABLE "soqBids"`);
        await queryRunner.query(`DROP TABLE "supportingDocuments"`);
        await queryRunner.query(`DROP TABLE "bidLabor"`);
        await queryRunner.query(`DROP TABLE "bidLaborNotes"`);
        await queryRunner.query(`DROP TABLE "bidMaterialAttachments"`);
        await queryRunner.query(`DROP TABLE "materialAttachments"`);
    }

}
