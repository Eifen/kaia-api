import type { MigrationInterface, QueryRunner } from "typeorm";

export class UsersUnique1795820846561 implements MigrationInterface {
    name = 'UsersUnique1795820846561'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_074a1f262efaca6aba16f7ed92" ON "users"  ("user_name") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_074a1f262efaca6aba16f7ed92"`);
    }

}
