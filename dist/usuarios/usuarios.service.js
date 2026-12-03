"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const typeorm_1 = require("@nestjs/typeorm");
const usuario_entity_1 = require("./entities/usuario.entity");
const typeorm_2 = require("typeorm");
const bcrypt = __importStar(require("bcrypt"));
const node_crypto_2 = require("node:crypto");
const password_util_1 = require("./utils/password.util");
let UsuariosService = class UsuariosService {
    usuariosRepository;
    constructor(usuariosRepository) {
        this.usuariosRepository = usuariosRepository;
    }
    async create(createUsuarioDto, assignedRole = createUsuarioDto.rol ?? 'CLIENTE') {
        let usuario = await this.usuariosRepository.findOneBy({
            usuario: createUsuarioDto.usuario,
        });
        if (usuario) {
            throw new common_1.ConflictException('El nombre de usuario ya está en uso');
        }
        if (createUsuarioDto.nitCi) {
            const cliente = await this.usuariosRepository.findOneBy({
                nitCi: createUsuarioDto.nitCi,
            });
            if (cliente) {
                throw new common_1.ConflictException('El NIT/CI ya está registrado');
            }
        }
        usuario = this.usuariosRepository.create({
            usuario: createUsuarioDto.usuario,
            clave: createUsuarioDto.clave,
            nombreCompleto: createUsuarioDto.nombreCompleto,
            rol: assignedRole,
            estado: createUsuarioDto.estado ?? true,
            nitCi: createUsuarioDto.nitCi ?? null,
            telefono: createUsuarioDto.telefono ?? null,
            email: createUsuarioDto.email ?? null,
        });
        return this.usuariosRepository.save(usuario);
    }
    async findClients() {
        return this.usuariosRepository.find({
            where: { rol: 'CLIENTE', estado: true },
            select: {
                id: true,
                usuario: true,
                nombreCompleto: true,
                nitCi: true,
                telefono: true,
                email: true,
                rol: true,
                estado: true,
            },
            order: { nombreCompleto: 'ASC' },
        });
    }
    async createClientProfile(createClientePerfilDto) {
        let username = createClientePerfilDto.usuario?.trim();
        if (username) {
            const existingUser = await this.usuariosRepository.findOneBy({
                usuario: username,
            });
            if (existingUser) {
                throw new common_1.ConflictException('El nombre de usuario ya está en uso');
            }
        }
        else {
            username = await this.generateUniqueClientUsername();
        }
        const existingClient = await this.usuariosRepository.findOneBy({
            nitCi: createClientePerfilDto.nitCi,
        });
        if (existingClient) {
            throw new common_1.ConflictException('El cliente con este NIT/CI ya existe');
        }
        const usuario = this.usuariosRepository.create({
            usuario: username,
            clave: createClientePerfilDto.clave || null,
            nombreCompleto: createClientePerfilDto.nombreCompleto,
            nitCi: createClientePerfilDto.nitCi,
            telefono: createClientePerfilDto.telefono ?? null,
            email: createClientePerfilDto.email ?? null,
            rol: 'CLIENTE',
            estado: true,
        });
        return this.usuariosRepository.save(usuario);
    }
    async generateUniqueClientUsername() {
        for (let attempt = 0; attempt < 5; attempt += 1) {
            const username = `cliente_${(0, node_crypto_1.randomBytes)(12).toString('hex')}`;
            const existingUser = await this.usuariosRepository.findOneBy({
                usuario: username,
            });
            if (!existingUser) {
                return username;
            }
        }
        throw new common_1.ConflictException('No se pudo generar un nombre de usuario único para el cliente.');
    }
    async findAll() {
        return this.usuariosRepository.find();
    }
    async findOne(id) {
        const usuario = await this.usuariosRepository.findOneBy({ id });
        if (!usuario) {
            throw new common_1.NotFoundException('El usuario no existe');
        }
        return usuario;
    }
    async update(id, updateUsuarioDto) {
        const usuario = await this.findOne(id);
        Object.assign(usuario, updateUsuarioDto);
        return this.usuariosRepository.save(usuario);
    }
    async remove(id) {
        const usuario = await this.findOne(id);
        return this.usuariosRepository.remove(usuario);
    }
    async validate(usuarioStr, claveStr) {
        const usuarioOk = await this.usuariosRepository
            .createQueryBuilder('usuario')
            .where('usuario.usuario = :usuario', { usuario: usuarioStr })
            .select([
            'usuario.id',
            'usuario.usuario',
            'usuario.nombreCompleto',
            'usuario.rol',
            'usuario.estado',
        ])
            .addSelect('usuario.clave')
            .getOne();
        if (!usuarioOk ||
            !usuarioOk.estado ||
            typeof usuarioOk.clave !== 'string' ||
            usuarioOk.clave.length === 0) {
            throw new common_1.UnauthorizedException('Usuario o clave incorrectos');
        }
        const storedPassword = usuarioOk.clave;
        const isPasswordValid = (0, password_util_1.isBcryptHash)(storedPassword)
            ? await bcrypt.compare(claveStr, storedPassword)
            : await this.migrateLegacyPassword(usuarioOk, claveStr, storedPassword);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Usuario o clave incorrectos');
        }
        return {
            id: usuarioOk.id,
            usuario: usuarioOk.usuario,
            nombreCompleto: usuarioOk.nombreCompleto,
            rol: usuarioOk.rol,
            estado: usuarioOk.estado,
        };
    }
    async migrateLegacyPassword(usuario, submittedPassword, storedPassword) {
        const submittedBuffer = Buffer.from(submittedPassword);
        const storedBuffer = Buffer.from(storedPassword);
        const matches = submittedBuffer.length > 0 &&
            submittedBuffer.length === storedBuffer.length &&
            (0, node_crypto_2.timingSafeEqual)(submittedBuffer, storedBuffer);
        if (!matches) {
            return false;
        }
        usuario.clave = submittedPassword;
        await this.usuariosRepository.save(usuario);
        return true;
    }
};
exports.UsuariosService = UsuariosService;
exports.UsuariosService = UsuariosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(usuario_entity_1.Usuario)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsuariosService);
//# sourceMappingURL=usuarios.service.js.map