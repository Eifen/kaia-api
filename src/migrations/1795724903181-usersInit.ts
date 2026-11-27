import type { MigrationInterface, QueryRunner } from "typeorm";

export class UsersInit1795724903181 implements MigrationInterface {
    name = 'UsersInit1795724903181'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" ("user_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_name" character varying(30) NOT NULL, "user_password" character varying NOT NULL, CONSTRAINT "PK_96aac72f1574b88752e9fb00089" PRIMARY KEY ("user_id")); COMMENT ON COLUMN "users"."user_id" IS 'Id del usuario'; COMMENT ON COLUMN "users"."user_name" IS 'Nombre de acceso'; COMMENT ON COLUMN "users"."user_password" IS 'Contrase;a'`);
        await queryRunner.query(`COMMENT ON TABLE "users" IS 'Admin users'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`COMMENT ON TABLE "users" IS NULL`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}
