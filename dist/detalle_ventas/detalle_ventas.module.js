"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetalleVentasModule = void 0;
const common_1 = require("@nestjs/common");
const detalle_ventas_service_1 = require("./detalle_ventas.service");
const detalle_ventas_controller_1 = require("./detalle_ventas.controller");
const typeorm_1 = require("@nestjs/typeorm");
const detalle_venta_entity_1 = require("./entities/detalle_venta.entity");
let DetalleVentasModule = class DetalleVentasModule {
};
exports.DetalleVentasModule = DetalleVentasModule;
exports.DetalleVentasModule = DetalleVentasModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([detalle_venta_entity_1.DetalleVenta]),
        ],
        controllers: [detalle_ventas_controller_1.DetalleVentasController],
        providers: [detalle_ventas_service_1.DetalleVentasService],
    })
], DetalleVentasModule);
//# sourceMappingURL=detalle_ventas.module.js.map