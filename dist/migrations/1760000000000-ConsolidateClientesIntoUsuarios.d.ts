import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class ConsolidateClientesIntoUsuarios1760000000000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(_queryRunner: QueryRunner): Promise<void>;
}
