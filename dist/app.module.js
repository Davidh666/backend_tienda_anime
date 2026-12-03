"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const node_path_1 = require("node:path");
const categorias_module_1 = require("./categorias/categorias.module");
const productos_module_1 = require("./productos/productos.module");
const usuarios_module_1 = require("./usuarios/usuarios.module");
const ventas_module_1 = require("./ventas/ventas.module");
const detalle_ventas_module_1 = require("./detalle_ventas/detalle_ventas.module");
const auth_module_1 = require("./auth/auth.module");
const _1760000000000_ConsolidateClientesIntoUsuarios_1 = require("./migrations/1760000000000-ConsolidateClientesIntoUsuarios");
const _1760000001000_AddInventoryPurchasesAndBrands_1 = require("./migrations/1760000001000-AddInventoryPurchasesAndBrands");
const _1760000002000_AddMetodoPagoToVentas_1 = require("./migrations/1760000002000-AddMetodoPagoToVentas");
const _1760000003000_AddProductPurchaseCostsAndSalesCostSnapshot_1 = require("./migrations/1760000003000-AddProductPurchaseCostsAndSalesCostSnapshot");
const marcas_module_1 = require("./marcas/marcas.module");
const proveedores_module_1 = require("./proveedores/proveedores.module");
const compras_module_1 = require("./compras/compras.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: [
                    (0, node_path_1.resolve)(process.cwd(), 'backend_tienda_anime', '.env'),
                    (0, node_path_1.resolve)(process.cwd(), '.env'),
                ],
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const portValue = configService.getOrThrow('DB_PORT');
                    const port = Number(portValue);
                    if (!Number.isInteger(port) || port < 1 || port > 65535) {
                        throw new Error('DB_PORT must be an integer between 1 and 65535');
                    }
                    return {
                        type: 'postgres',
                        host: configService.getOrThrow('DB_HOST'),
                        port,
                        username: configService.getOrThrow('DB_USERNAME'),
                        password: configService.getOrThrow('DB_PASSWORD'),
                        database: configService.getOrThrow('DB_DATABASE'),
                        entities: [__dirname + '/**/*.entity{.ts,.js}'],
                        migrations: [
                            _1760000000000_ConsolidateClientesIntoUsuarios_1.ConsolidateClientesIntoUsuarios1760000000000,
                            _1760000001000_AddInventoryPurchasesAndBrands_1.AddInventoryPurchasesAndBrands1760000001000,
                            _1760000002000_AddMetodoPagoToVentas_1.AddMetodoPagoToVentas1760000002000,
                            _1760000003000_AddProductPurchaseCostsAndSalesCostSnapshot_1.AddProductPurchaseCostsAndSalesCostSnapshot1760000003000,
                        ],
                        migrationsRun: true,
                        synchronize: true,
                        autoLoadEntities: true,
                    };
                },
            }),
            categorias_module_1.CategoriasModule,
            productos_module_1.ProductosModule,
            usuarios_module_1.UsuariosModule,
            ventas_module_1.VentasModule,
            detalle_ventas_module_1.DetalleVentasModule,
            auth_module_1.AuthModule,
            marcas_module_1.MarcasModule,
            proveedores_module_1.ProveedoresModule,
            compras_module_1.ComprasModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map