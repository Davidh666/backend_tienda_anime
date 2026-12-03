"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetalleVentasController = void 0;
const common_1 = require("@nestjs/common");
const detalle_ventas_service_1 = require("./detalle_ventas.service");
const create_detalle_venta_dto_1 = require("./dto/create-detalle_venta.dto");
const update_detalle_venta_dto_1 = require("./dto/update-detalle_venta.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let DetalleVentasController = class DetalleVentasController {
    detalleVentasService;
    constructor(detalleVentasService) {
        this.detalleVentasService = detalleVentasService;
    }
    create(createDetalleVentaDto) {
        return this.detalleVentasService.create(createDetalleVentaDto);
    }
    findAll() {
        return this.detalleVentasService.findAll();
    }
    findOne(id) {
        return this.detalleVentasService.findOne(+id);
    }
    update(id, updateDetalleVentaDto) {
        return this.detalleVentasService.update(+id, updateDetalleVentaDto);
    }
    remove(id) {
        return this.detalleVentasService.remove(+id);
    }
};
exports.DetalleVentasController = DetalleVentasController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un detalle de venta (solo administrador)' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Detalle creado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_detalle_venta_dto_1.CreateDetalleVentaDto]),
    __metadata("design:returntype", void 0)
], DetalleVentasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar detalles de venta (solo administrador)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de detalles.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DetalleVentasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Consultar un detalle por ID (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Detalle encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Detalle no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DetalleVentasController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un detalle (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Detalle actualizado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_detalle_venta_dto_1.UpdateDetalleVentaDto]),
    __metadata("design:returntype", void 0)
], DetalleVentasController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar un detalle (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Detalle eliminado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DetalleVentasController.prototype, "remove", null);
exports.DetalleVentasController = DetalleVentasController = __decorate([
    (0, swagger_1.ApiTags)('Detalles de venta'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.Controller)('detalle-ventas'),
    (0, common_1.UseInterceptors)(common_1.ClassSerializerInterceptor),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    __metadata("design:paramtypes", [detalle_ventas_service_1.DetalleVentasService])
], DetalleVentasController);
//# sourceMappingURL=detalle_ventas.controller.js.map