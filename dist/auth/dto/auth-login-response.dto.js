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
exports.AuthLoginResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AuthLoginResponseDto {
    id;
    usuario;
    nombreCompleto;
    rol;
    estado;
    accessToken;
    access_token;
}
exports.AuthLoginResponseDto = AuthLoginResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 7 }),
    __metadata("design:type", Number)
], AuthLoginResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'vendedor01' }),
    __metadata("design:type", String)
], AuthLoginResponseDto.prototype, "usuario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Akira Tanaka' }),
    __metadata("design:type", String)
], AuthLoginResponseDto.prototype, "nombreCompleto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['ADMINISTRADOR', 'VENDEDOR', 'CLIENTE'] }),
    __metadata("design:type", String)
], AuthLoginResponseDto.prototype, "rol", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], AuthLoginResponseDto.prototype, "estado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'JWT Bearer para las rutas protegidas.',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }),
    __metadata("design:type", String)
], AuthLoginResponseDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'JWT Bearer para las rutas protegidas.',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }),
    __metadata("design:type", String)
], AuthLoginResponseDto.prototype, "access_token", void 0);
//# sourceMappingURL=auth-login-response.dto.js.map