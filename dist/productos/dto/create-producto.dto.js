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
exports.CreateProductoDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateProductoDto {
    codigo;
    nombre;
    descripcion;
    precioVenta;
    precioCompra;
    stock;
    imagenUrl;
    categoriaId;
    marcaId;
    estado;
}
exports.CreateProductoDto = CreateProductoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'FIG-001', maxLength: 30 }),
    (0, class_validator_1.IsString)({ message: 'El código debe ser una cadena de texto.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El código no puede estar vacío.' }),
    (0, class_validator_1.MaxLength)(30, { message: 'El código no puede tener más de 30 caracteres.' }),
    __metadata("design:type", String)
], CreateProductoDto.prototype, "codigo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Figura de colección', maxLength: 100 }),
    (0, class_validator_1.IsString)({ message: 'El nombre debe ser una cadena de texto.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre no puede estar vacío.' }),
    (0, class_validator_1.MaxLength)(100, { message: 'El nombre no puede tener más de 100 caracteres.' }),
    __metadata("design:type", String)
], CreateProductoDto.prototype, "nombre", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Edición coleccionista.' }),
    (0, class_validator_1.IsString)({ message: 'La descripción debe ser una cadena de texto.' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateProductoDto.prototype, "descripcion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150.5, minimum: 0 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'El precio de venta debe ser un número válido.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El precio de venta es obligatorio.' }),
    (0, class_validator_1.Min)(0, { message: 'El precio de venta no puede ser negativo.' }),
    (0, class_validator_1.Max)(99999999.99, { message: 'El precio de venta supera el máximo permitido.' }),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "precioVenta", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100, minimum: 0 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'El precio de compra debe ser un número válido.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El precio de compra es obligatorio.' }),
    (0, class_validator_1.Min)(0, { message: 'El precio de compra no puede ser negativo.' }),
    (0, class_validator_1.Max)(99999999.99, {
        message: 'El precio de compra supera el máximo permitido.',
    }),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "precioCompra", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10, minimum: 0 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsInt)({ message: 'El stock debe ser un número entero.' }),
    (0, class_validator_1.Min)(0, { message: 'El stock no puede ser negativo.' }),
    (0, class_validator_1.Max)(2147483647, { message: 'El stock supera el máximo permitido.' }),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "stock", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'https://example.com/image.jpg', maxLength: 255 }),
    (0, class_validator_1.IsString)({ message: 'La URL de la imagen debe ser una cadena de texto.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255, { message: 'La URL de la imagen no puede tener más de 255 caracteres.' }),
    __metadata("design:type", String)
], CreateProductoDto.prototype, "imagenUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, description: 'ID de una categoría activa.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'El ID de la categoría debe ser un número entero.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El ID de la categoría es obligatorio.' }),
    (0, class_validator_1.Min)(1, { message: 'El ID de la categoría debe ser positivo.' }),
    __metadata("design:type", Number)
], CreateProductoDto.prototype, "categoriaId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID de la marca.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'El ID de la marca debe ser un número entero.' }),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateProductoDto.prototype, "marcaId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_validator_1.IsBoolean)({ message: 'El estado debe ser verdadero o falso.' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateProductoDto.prototype, "estado", void 0);
//# sourceMappingURL=create-producto.dto.js.map