import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterTableProjectRemoveSubUser1734870121851 implements MigrationInterface {
    name = 'AlterTableProjectRemoveSubUser1734870121851'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_37500eee10f4632bfa5eba20fef"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "assignedProjectId"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "assignedProjectId" integer`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_37500eee10f4632bfa5eba20fef" FOREIGN KEY ("assignedProjectId") REFERENCES "projects"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
