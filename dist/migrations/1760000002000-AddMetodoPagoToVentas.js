"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddMetodoPagoToVentas1760000002000 = void 0;
const typeorm_1 = require("typeorm");
class AddMetodoPagoToVentas1760000002000 {
    name = 'AddMetodoPagoToVentas1760000002000';
    async up(queryRunner) {
        if (!(await queryRunner.hasTable('ventas')))
            return;
        await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "ventas_metodo_pago_enum" AS ENUM ('EFECTIVO', 'QR');
      EXCEPTION
        WHEN duplicate_object THEN NULL;
      END $$
    `);
        if (!(await queryRunner.hasColumn('ventas', 'metodo_pago'))) {
            await queryRunner.addColumn('ventas', new typeorm_1.TableColumn({
                name: 'metodo_pago',
                type: 'enum',
                enum: ['EFECTIVO', 'QR'],
                enumName: 'ventas_metodo_pago_enum',
                isNullable: true,
            }));
        }
    }
    async down(queryRunner) {
        if (await queryRunner.hasColumn('ventas', 'metodo_pago')) {
            await queryRunner.dropColumn('ventas', 'metodo_pago');
        }
        await queryRunner.query('DROP TYPE IF EXISTS "ventas_metodo_pago_enum"');
    }
}
exports.AddMetodoPagoToVentas1760000002000 = AddMetodoPagoToVentas1760000002000;
//# sourceMappingURL=1760000002000-AddMetodoPagoToVentas.js.map