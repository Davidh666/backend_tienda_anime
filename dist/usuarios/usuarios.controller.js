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
exports.UsuariosController = void 0;
const common_1 = require("@nestjs/common");
const usuarios_service_1 = require("./usuarios.service");
const create_usuario_dto_1 = require("./dto/create-usuario.dto");
const register_usuario_dto_1 = require("./dto/register-usuario.dto");
const update_usuario_dto_1 = require("./dto/update-usuario.dto");
const create_cliente_perfil_dto_1 = require("./dto/create-cliente-perfil.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const auth_public_decorator_1 = require("../auth/decorators/auth-public.decorator");
const swagger_1 = require("@nestjs/swagger");
let UsuariosController = class UsuariosController {
    usuariosService;
    constructor(usuariosService) {
        this.usuariosService = usuariosService;
    }
    register(registerUsuarioDto) {
        const createUsuarioDto = {
            usuario: registerUsuarioDto.usuario,
            clave: registerUsuarioDto.clave,
            nombreCompleto: registerUsuarioDto.nombreCompleto,
            rol: 'CLIENTE',
            estado: true,
            nitCi: registerUsuarioDto.nitCi,
            telefono: registerUsuarioDto.telefono,
            email: registerUsuarioDto.email,
        };
        return this.usuariosService.create(createUsuarioDto, 'CLIENTE');
    }
    createAdministrator(createUsuarioDto) {
        return this.usuariosService.create({
            usuario: createUsuarioDto.usuario,
            clave: createUsuarioDto.clave,
            nombreCompleto: createUsuarioDto.nombreCompleto,
            rol: 'ADMINISTRADOR',
            estado: createUsuarioDto.estado,
            nitCi: createUsuarioDto.nitCi,
            telefono: createUsuarioDto.telefono,
            email: createUsuarioDto.email,
        }, 'ADMINISTRADOR');
    }
    findClients() {
        return this.usuariosService.findClients();
    }
    createClientProfile(createClientePerfilDto) {
        return this.usuariosService.createClientProfile(createClientePerfilDto);
    }
    findAll() {
        return this.usuariosService.findAll();
    }
    findOne(id) {
        return this.usuariosService.findOne(+id);
    }
    update(id, updateUsuarioDto) {
        return this.usuariosService.update(+id, updateUsuarioDto);
    }
    remove(id) {
        return this.usuariosService.remove(+id);
    }
};
exports.UsuariosController = UsuariosController;
__decorate([
    (0, common_1.Post)(),
    (0, auth_public_decorator_1.Public)(),
    (0, roles_decorator_1.Roles)(),
    (0, swagger_1.ApiOperation)({ summary: 'Registrar una cuenta de cliente' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Cuenta creada como cliente.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'El nombre de usuario ya existe.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_usuario_dto_1.RegisterUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('administradores'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Crear una cuenta de administrador' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Cuenta creada sin exponer su clave.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Rol sin permisos.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_usuario_dto_1.CreateUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "createAdministrator", null);
__decorate([
    (0, common_1.Get)('clientes'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar perfiles de clientes activos' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de clientes sin datos de clave.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "findClients", null);
__decorate([
    (0, common_1.Post)('clientes'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR', 'VENDEDOR'),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un perfil de cliente para una venta de caja' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Perfil de cliente creado.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'El NIT/CI ya está registrado.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_cliente_perfil_dto_1.CreateClientePerfilDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "createClientProfile", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar usuarios (solo administrador)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de usuarios.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Consultar un usuario por ID (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuario encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Usuario no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un usuario (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuario actualizado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_usuario_dto_1.UpdateUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar un usuario (solo administrador)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuario eliminado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "remove", null);
exports.UsuariosController = UsuariosController = __decorate([
    (0, swagger_1.ApiTags)('Usuarios'),
    (0, common_1.Controller)('usuarios'),
    (0, common_1.UseInterceptors)(common_1.ClassSerializerInterceptor),
    (0, roles_decorator_1.Roles)('ADMINISTRADOR'),
    __metadata("design:paramtypes", [usuarios_service_1.UsuariosService])
], UsuariosController);
//# sourceMappingURL=usuarios.controller.js.map