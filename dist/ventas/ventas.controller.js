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
exports.VentasController = void 0;
const common_1 = require("@nestjs/common");
const ventas_service_1 = require("./ventas.service");
const create_venta_dto_1 = require("./dto/create-venta.dto");
const create_pedido_dto_1 = require("./dto/create-pedido.dto");
const get_reporte_diario_dto_1 = require("./dto/get-reporte-diario.dto");
const update_venta_dto_1 = require("./dto/update-venta.dto");
const update_venta_estado_dto_1 = require("./dto/update-venta-estado.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let VentasController = class VentasController {
    ventasService;
    constructor(ventasService) {
        this.ventasService = ventasService;
    }
    async create(createVentaDto, request) {
        const venta = await this.ventasService.create(createVentaDto, request.user.id);
        return this.forSalesRole(venta, request.user.rol);
    }
    async findAll(request) {
        const ventas = await this.ventasService.findAll(request.user.id, request.user.rol);
        return request.user.rol === 'ADMINISTRADOR'
            ? ventas
            : ventas.map((venta) => this.withoutCosts(venta));
    }
    reporteDiario(query) {
        return this.ventasService.reporteDiario(query);
    }
    async createPedido(createPedidoDto, request) {
        const venta = await this.ventasService.createPedido(createPedidoDto, request.user.id);
        return this.withoutCosts(venta);
    }
    async findOne(id, request) {
        const venta = await this.ventasService.findOne(Number(id), request.user.id, request.user.rol);
        return this.forSalesRole(venta, request.user.rol);
    }
    update(id, updateVentaDto) {
        return this.ventasService.update(Number(id), updateVentaDto);
    }
    updateEstado(id, updateVentaEstadoDto, request) {
        return this.ventasService
            .updateEstado(Number(id), updateVentaEstadoDto)
            .then((venta) => this.forSalesRole(venta, request.user.rol));
    }
    remove(id) {
        return this.ventasService.remove(Number(id));
    }
    forSalesRole(venta, rol) {
        return rol === 'ADMINISTRADOR' ? venta : this.withoutCosts(venta);
    }
    withoutCosts(venta) {
        const { detalles, ...sale } = venta;
        return {
            ...sale,
            detalles: detalles.map(({ costoUnitario, producto, ...detalle }) => {
                void costoUnitario;
                const { precioCompra, ...publicProduct } = producto;
                void precioCompra;
                return { ...detalle, producto: publicProduct };
            }),
        };
    }
};
exports.VentasController = VentasController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Registrar una venta usando precios y stock del servidor',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Venta y detalles registrados.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Stock insuficiente o solicitud inválida.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cliente o producto no disponible.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_venta_dto_1.CreateVentaDto, Object]),
    __metadata("design:returntype", Promise)
], VentasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar ventas; los vendedores solo ven las propias',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de ventas.' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VentasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('reporte-diario'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({
        summary: 'Obtener resumen diario e historial detallado de ventas confirmadas',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Reporte diario de ventas.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'El rango de fechas no es válido.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_reporte_diario_dto_1.GetReporteDiarioDto]),
    __metadata("design:returntype", void 0)
], VentasController.prototype, "reporteDiario", null);
__decorate([
    (0, common_1.Post)('pedidos'),
    (0, roles_decorator_1.Roles)('CLIENTE'),
    (0, swagger_1.ApiOperation)({
        summary: 'Crear un pedido pendiente como cliente autenticado',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Pedido creado y stock reservado.',
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Stock insuficiente.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Producto no disponible.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_pedido_dto_1.CreatePedidoDto, Object]),
    __metadata("design:returntype", Promise)
], VentasController.prototype, "createPedido", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'),
    (0, swagger_1.ApiOperation)({
        summary: 'Consultar una venta; los vendedores solo acceden a las propias',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Venta encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Venta no encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VentasController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar el estado de una venta (administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Venta actualizada.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_venta_dto_1.UpdateVentaDto]),
    __metadata("design:returntype", void 0)
], VentasController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/estado'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR'),
    (0, swagger_1.ApiOperation)({
        summary: 'Aprobar o rechazar un pedido pendiente',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Estado del pedido actualizado.' }),
    (0, swagger_1.ApiResponse)({
        status: 409,
        description: 'El pedido ya fue resuelto.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_venta_estado_dto_1.UpdateVentaEstadoDto, Object]),
    __metadata("design:returntype", void 0)
], VentasController.prototype, "updateEstado", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar una venta (administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Venta eliminada.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VentasController.prototype, "remove", null);
exports.VentasController = VentasController = __decorate([
    (0, swagger_1.ApiTags)('Ventas'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.Controller)('ventas'),
    (0, common_1.UseInterceptors)(common_1.ClassSerializerInterceptor),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR'),
    __metadata("design:paramtypes", [ventas_service_1.VentasService])
], VentasController);
//# sourceMappingURL=ventas.controller.js.map