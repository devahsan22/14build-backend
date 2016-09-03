import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTablesUserModule1734835576266 implements MigrationInterface {
    name = 'AddTablesUserModule1734835576266'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "roles" ("id" SERIAL NOT NULL, "role" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP, "createdById" integer NOT NULL, CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "projects" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" text, "createdById" integer NOT NULL, CONSTRAINT "PK_6271df0a7aed1d6c0691ce6ac50" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "categories" ("id" SERIAL NOT NULL, "categoryEntity" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP, "createdById" integer NOT NULL, CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "userGallery" ("id" SERIAL NOT NULL, "imageUrl" character varying NOT NULL, "userProfileId" integer, CONSTRAINT "PK_2ef4dffd46ca0e77e6fb01bb1fa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "userProfile" ("id" SERIAL NOT NULL, "profile" character varying, "name" character varying, "email" character varying NOT NULL, "businessType" character varying, "location" character varying, "Description" text, "year" integer, "employeeCount" integer, "specialities" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP, "userId" integer, CONSTRAINT "UQ_e55a470e06298fde81be86b10ac" UNIQUE ("email"), CONSTRAINT "REL_fd6145155701ec2e0f503d72fa" UNIQUE ("userId"), CONSTRAINT "PK_e00a556d077bd0ed3f73198e3a0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "name" character varying, "email" character varying NOT NULL, "phoneNumber" character varying, "kycStatus" character varying DEFAULT 'pending', "country" character varying, "city" character varying, "industry" character varying, "clerkUserId" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP, "assignedProjectId" integer, "categoryId" integer, "roleId" integer, CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "UQ_2530170f5916a86260a173b08ae" UNIQUE ("clerkUserId"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "roles" ADD CONSTRAINT "FK_cec119ce18936c7b6c24142be3e" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "projects" ADD CONSTRAINT "FK_f55144dc92df43cd1dad5d29b90" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "categories" ADD CONSTRAINT "FK_a6ada6f4dcf60db496fe71d7a96" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "userGallery" ADD CONSTRAINT "FK_460f9b040f68678e0a1616105bb" FOREIGN KEY ("userProfileId") REFERENCES "userProfile"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "userProfile" ADD CONSTRAINT "FK_fd6145155701ec2e0f503d72fa4" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_37500eee10f4632bfa5eba20fef" FOREIGN KEY ("assignedProjectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_94eb8e877628f1a88e80a553449" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_368e146b785b574f42ae9e53d5e" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_368e146b785b574f42ae9e53d5e"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_94eb8e877628f1a88e80a553449"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_37500eee10f4632bfa5eba20fef"`);
        await queryRunner.query(`ALTER TABLE "userProfile" DROP CONSTRAINT "FK_fd6145155701ec2e0f503d72fa4"`);
        await queryRunner.query(`ALTER TABLE "userGallery" DROP CONSTRAINT "FK_460f9b040f68678e0a1616105bb"`);
        await queryRunner.query(`ALTER TABLE "categories" DROP CONSTRAINT "FK_a6ada6f4dcf60db496fe71d7a96"`);
        await queryRunner.query(`ALTER TABLE "projects" DROP CONSTRAINT "FK_f55144dc92df43cd1dad5d29b90"`);
        await queryRunner.query(`ALTER TABLE "roles" DROP CONSTRAINT "FK_cec119ce18936c7b6c24142be3e"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "userProfile"`);
        await queryRunner.query(`DROP TABLE "userGallery"`);
        await queryRunner.query(`DROP TABLE "categories"`);
        await queryRunner.query(`DROP TABLE "projects"`);
        await queryRunner.query(`DROP TABLE "roles"`);
    }

}
