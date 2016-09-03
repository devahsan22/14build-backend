import { MigrationInterface, QueryRunner } from "typeorm";

export class SoqTables1735721216851 implements MigrationInterface {
    name = 'SoqTables1735721216851'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" RENAME COLUMN "categoryEntity" TO "name"`);
        await queryRunner.query(`ALTER TABLE "projects" ALTER COLUMN "projectImage" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projects" ALTER COLUMN "projectImage" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "categories" RENAME COLUMN "name" TO "categoryEntity"`);
    }

}
