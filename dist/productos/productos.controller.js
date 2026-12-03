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
exports.ProductosController = void 0;
const common_1 = require("@nestjs/common");
const productos_service_1 = require("./productos.service");
const create_producto_dto_1 = require("./dto/create-producto.dto");
const update_producto_dto_1 = require("./dto/update-producto.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let ProductosController = class ProductosController {
    productosService;
    constructor(productosService) {
        this.productosService = productosService;
    }
    create(createProductoDto) {
        return this.productosService.create(createProductoDto);
    }
    async findAll(request, categoriaId, marcaId) {
        const productos = await this.productosService.findAll(categoriaId, marcaId);
        return productos.map((producto) => this.forCatalogRole(producto, request.user.rol));
    }
    async findOne(id, request) {
        const producto = await this.productosService.findOne(+id);
        return this.forCatalogRole(producto, request.user.rol);
    }
    update(id, updateProductoDto) {
        return this.productosService.update(+id, updateProductoDto);
    }
    remove(id) {
        return this.productosService.remove(+id);
    }
    forCatalogRole(producto, rol) {
        if (rol === 'ADMINISTRADOR')
            return producto;
        const { precioCompra, ...publicProduct } = producto;
        void precioCompra;
        return publicProduct;
    }
};
exports.ProductosController = ProductosController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un producto (solo administrador)' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Producto creado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_producto_dto_1.CreateProductoDto]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar productos' }),
    (0, swagger_1.ApiQuery)({ name: 'categoriaId', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'marcaId', required: false, type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de productos.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('categoriaId')),
    __param(2, (0, common_1.Query)('marcaId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Consultar un producto por ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Producto encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Producto no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un producto (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Producto actualizado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_producto_dto_1.UpdateProductoDto]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar un producto (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Producto eliminado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductosController.prototype, "remove", null);
exports.ProductosController = ProductosController = __decorate([
    (0, swagger_1.ApiTags)('Productos'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.Controller)('productos'),
    (0, common_1.UseInterceptors)(common_1.ClassSerializerInterceptor),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'),
    __metadata("design:paramtypes", [productos_service_1.ProductosService])
], ProductosController);
//# sourceMappingURL=productos.controller.js.map