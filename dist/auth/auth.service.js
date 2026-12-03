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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const usuarios_service_1 = require("../usuarios/usuarios.service");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    usuarioService;
    jwtService;
    constructor(usuarioService, jwtService) {
        this.usuarioService = usuarioService;
        this.jwtService = jwtService;
    }
    async login(authLoginDto) {
        const { usuario, clave } = authLoginDto;
        const usuarioOk = await this.usuarioService.validate(usuario, clave);
        return this.createSession(usuarioOk);
    }
    async register(registerUsuarioDto) {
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
        const usuario = await this.usuarioService.create(createUsuarioDto, 'CLIENTE');
        return this.createSession(usuario);
    }
    async createSession(usuario) {
        const accessToken = await this.getAccessToken({ sub: usuario.id });
        return {
            id: usuario.id,
            usuario: usuario.usuario,
            nombreCompleto: usuario.nombreCompleto,
            rol: usuario.rol,
            estado: usuario.estado,
            accessToken,
            access_token: accessToken,
        };
    }
    async getAccessToken(payload) {
        return this.jwtService.signAsync(payload);
    }
    async verifyPayload(payload) {
        let usuario;
        try {
            usuario = await this.usuarioService.findOne(payload.sub);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException) {
                throw new common_1.UnauthorizedException('Token inválido');
            }
            throw error;
        }
        if (!usuario.estado ||
            !['ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'].includes(usuario.rol)) {
            throw new common_1.UnauthorizedException('La cuenta no está habilitada');
        }
        return usuario;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [usuarios_service_1.UsuariosService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map