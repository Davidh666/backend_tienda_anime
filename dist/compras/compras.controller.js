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
exports.ComprasController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const create_compra_dto_1 = require("./dto/create-compra.dto");
const update_compra_estado_dto_1 = require("./dto/update-compra-estado.dto");
const compras_service_1 = require("./compras.service");
let ComprasController = class ComprasController {
    comprasService;
    constructor(comprasService) {
        this.comprasService = comprasService;
    }
    create(dto, request) {
        return this.comprasService.create(dto, request.user.id);
    }
    findAll() {
        return this.comprasService.findAll();
    }
    findOne(id) {
        return this.comprasService.findOne(id);
    }
    updateEstado(id, _dto) {
        return this.comprasService.cancel(id);
    }
};
exports.ComprasController = ComprasController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Registrar compra de inventario y aumentar stock' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_compra_dto_1.CreateCompraDto, Object]),
    __metadata("design:returntype", void 0)
], ComprasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar compras con proveedor, usuario y productos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ComprasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Consultar compra y sus detalles' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ComprasController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/estado'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Anular una compra y descontar el stock ingresado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_compra_estado_dto_1.UpdateCompraEstadoDto]),
    __metadata("design:returntype", void 0)
], ComprasController.prototype, "updateEstado", null);
exports.ComprasController = ComprasController = __decorate([
    (0, swagger_1.ApiTags)('Compras'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.Controller)('compras'),
    (0, common_1.UseInterceptors)(common_1.ClassSerializerInterceptor),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR'),
    __metadata("design:paramtypes", [compras_service_1.ComprasService])
], ComprasController);
//# sourceMappingURL=compras.controller.js.map