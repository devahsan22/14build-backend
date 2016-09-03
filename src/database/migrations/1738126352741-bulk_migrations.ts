import { MigrationInterface, QueryRunner } from "typeorm";

export class BulkMigrations1738126352741 implements MigrationInterface {
    name = 'BulkMigrations1738126352741'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "userProfile" DROP CONSTRAINT "FK_899088b970e37267c00b33aeb94"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_8d7891ecc41ac3858a5f477afc7"`);
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME COLUMN "businessTypeId" TO "businessType"`);
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME CONSTRAINT "UQ_899088b970e37267c00b33aeb94" TO "UQ_c310cdce9a8a5bc2e0122efe426"`);
        await queryRunner.query(`CREATE TABLE "dailyLogs" ("id" SERIAL NOT NULL, "logDate" date NOT NULL, "logDescription" text NOT NULL, "weatherCondition" character varying NOT NULL, "temperature" character varying NOT NULL, "crewSize" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP, "createdById" integer NOT NULL, "projectId" integer NOT NULL, CONSTRAINT "PK_bc7cae250fa0fe467d512b54619" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "projectGallery" ("id" SERIAL NOT NULL, "attachment" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "projectId" integer, CONSTRAINT "PK_36c9108075c34a78796c70360c4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "awardedBids" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "bidId" integer, "awardedById" integer, "awardedToId" integer, CONSTRAINT "REL_5e57d28b1b45069470f6251c56" UNIQUE ("bidId"), CONSTRAINT "PK_2325a7af12402b71f2dda446c98" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "sms" ("id" SERIAL NOT NULL, "sms" character varying NOT NULL, "sentToId" integer NOT NULL, "sentById" integer NOT NULL, CONSTRAINT "PK_60793c2f16aafe0513f8817eae8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_8d7891ecc41ac3858a5f477afc7"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "kycId"`);
        await queryRunner.query(`ALTER TABLE "kyc" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "kyc" ADD CONSTRAINT "UQ_ca948073ed4a3ba22030d37b3db" UNIQUE ("userId")`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP CONSTRAINT "UQ_c310cdce9a8a5bc2e0122efe426"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP COLUMN "businessType"`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD "businessType" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" ADD CONSTRAINT "UQ_0d4fc174725af2e089922006285" UNIQUE ("email")`);
        await queryRunner.query(`ALTER TABLE "dailyLogs" ADD CONSTRAINT "FK_fcd0d13d44d1ec3e738b765d746" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "dailyLogs" ADD CONSTRAINT "FK_179210a240402a89ba0090d59ad" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "projectGallery" ADD CONSTRAINT "FK_038a2e24d3dcdfb9556fe164fab" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "awardedBids" ADD CONSTRAINT "FK_5e57d28b1b45069470f6251c561" FOREIGN KEY ("bidId") REFERENCES "soqBids"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "awardedBids" ADD CONSTRAINT "FK_3d04357a4d3a8cca4244eec1ef3" FOREIGN KEY ("awardedById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "awardedBids" ADD CONSTRAINT "FK_303911df02065f0fe9bd6db887e" FOREIGN KEY ("awardedToId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sms" ADD CONSTRAINT "FK_91acbf63742d0b35b2d458e5125" FOREIGN KEY ("sentToId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "sms" ADD CONSTRAINT "FK_ec74073a7f5a23805a81ec79711" FOREIGN KEY ("sentById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "kyc" ADD CONSTRAINT "FK_ca948073ed4a3ba22030d37b3db" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "kyc" DROP CONSTRAINT "FK_ca948073ed4a3ba22030d37b3db"`);
        await queryRunner.query(`ALTER TABLE "sms" DROP CONSTRAINT "FK_ec74073a7f5a23805a81ec79711"`);
        await queryRunner.query(`ALTER TABLE "sms" DROP CONSTRAINT "FK_91acbf63742d0b35b2d458e5125"`);
        await queryRunner.query(`ALTER TABLE "awardedBids" DROP CONSTRAINT "FK_303911df02065f0fe9bd6db887e"`);
        await queryRunner.query(`ALTER TABLE "awardedBids" DROP CONSTRAINT "FK_3d04357a4d3a8cca4244eec1ef3"`);
        await queryRunner.query(`ALTER TABLE "awardedBids" DROP CONSTRAINT "FK_5e57d28b1b45069470f6251c561"`);
        await queryRunner.query(`ALTER TABLE "projectGallery" DROP CONSTRAINT "FK_038a2e24d3dcdfb9556fe164fab"`);
        await queryRunner.query(`ALTER TABLE "dailyLogs" DROP CONSTRAINT "FK_179210a240402a89ba0090d59ad"`);
        await queryRunner.query(`ALTER TABLE "dailyLogs" DROP CONSTRAINT "FK_fcd0d13d44d1ec3e738b765d746"`);
        await queryRunner.query(`ALTER TABLE "invitedUsers" DROP CONSTRAINT "UQ_0d4fc174725af2e089922006285"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP COLUMN "businessType"`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD "businessType" integer`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD CONSTRAINT "UQ_c310cdce9a8a5bc2e0122efe426" UNIQUE ("businessType")`);
        await queryRunner.query(`ALTER TABLE "kyc" DROP CONSTRAINT "UQ_ca948073ed4a3ba22030d37b3db"`);
        await queryRunner.query(`ALTER TABLE "kyc" DROP COLUMN "userId"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "kycId" integer`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_8d7891ecc41ac3858a5f477afc7" UNIQUE ("kycId")`);
        await queryRunner.query(`DROP TABLE "sms"`);
        await queryRunner.query(`DROP TABLE "awardedBids"`);
        await queryRunner.query(`DROP TABLE "projectGallery"`);
        await queryRunner.query(`DROP TABLE "dailyLogs"`);
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME CONSTRAINT "UQ_c310cdce9a8a5bc2e0122efe426" TO "UQ_899088b970e37267c00b33aeb94"`);
        await queryRunner.query(`ALTER TABLE "userProfile" RENAME COLUMN "businessType" TO "businessTypeId"`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_8d7891ecc41ac3858a5f477afc7" FOREIGN KEY ("kycId") REFERENCES "kyc"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD CONSTRAINT "FK_899088b970e37267c00b33aeb94" FOREIGN KEY ("businessTypeId") REFERENCES "business_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
