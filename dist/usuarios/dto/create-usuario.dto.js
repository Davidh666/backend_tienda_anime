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
exports.CreateUsuarioDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateUsuarioDto {
    usuario;
    clave;
    nombreCompleto;
    rol = 'CLIENTE';
    estado;
    nitCi;
    telefono;
    email;
}
exports.CreateUsuarioDto = CreateUsuarioDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'vendedor01', maxLength: 50 }),
    (0, class_validator_1.IsString)({ message: 'El campo usuario debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre de usuario es obligatorio' }),
    (0, class_validator_1.MaxLength)(50, { message: 'El usuario no puede tener más de 50 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "usuario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ writeOnly: true, minLength: 6, maxLength: 255 }),
    (0, class_validator_1.IsString)({ message: 'La clave debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'La clave es obligatoria' }),
    (0, class_validator_1.MinLength)(6, { message: 'La clave debe tener al menos 6 caracteres' }),
    (0, class_validator_1.MaxLength)(255, { message: 'La clave no puede exceder los 255 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "clave", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Akira Tanaka', maxLength: 100 }),
    (0, class_validator_1.IsString)({ message: 'El nombre completo debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre completo es obligatorio' }),
    (0, class_validator_1.MaxLength)(100, { message: 'El nombre completo no puede tener más de 100 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "nombreCompleto", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: ['ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'],
        default: 'CLIENTE',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'El rol debe ser una cadena de texto' }),
    (0, class_validator_1.Matches)(/^(ADMINISTRADOR|VENDEDOR|CLIENTE)$/, {
        message: 'El rol debe ser exactamente "ADMINISTRADOR", "VENDEDOR" o "CLIENTE"',
    }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "rol", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_validator_1.IsBoolean)({ message: 'El estado debe ser un valor booleano' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateUsuarioDto.prototype, "estado", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '1234567890', maxLength: 20 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "nitCi", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '+59170000000', maxLength: 15 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(15),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "telefono", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'cliente@example.com', maxLength: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "email", void 0);
//# sourceMappingURL=create-usuario.dto.js.map