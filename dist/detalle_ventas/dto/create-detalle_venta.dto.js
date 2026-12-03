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
exports.CreateDetalleVentaDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateDetalleVentaDto {
    ventaId;
    productoId;
    cantidad;
    precioUnitario;
    subtotal;
}
exports.CreateDetalleVentaDto = CreateDetalleVentaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 25 }),
    (0, class_validator_1.IsNumber)({}, { message: 'El ID de la venta debe ser un número' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'La venta es obligatoria' }),
    __metadata("design:type", Number)
], CreateDetalleVentaDto.prototype, "ventaId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12 }),
    (0, class_validator_1.IsNumber)({}, { message: 'El ID del producto debe ser un número' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El producto es obligatorio' }),
    __metadata("design:type", Number)
], CreateDetalleVentaDto.prototype, "productoId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, minimum: 1 }),
    (0, class_validator_1.IsNumber)({}, { message: 'La cantidad debe ser un número' }),
    (0, class_validator_1.IsPositive)({ message: 'La cantidad debe ser mayor a 0' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'La cantidad es obligatoria' }),
    __metadata("design:type", Number)
], CreateDetalleVentaDto.prototype, "cantidad", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 150.5, minimum: 0 }),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'El precio unitario debe ser un número con máximo 2 decimales' }),
    (0, class_validator_1.IsPositive)({ message: 'El precio unitario debe ser mayor a 0' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El precio unitario es obligatorio' }),
    __metadata("design:type", Number)
], CreateDetalleVentaDto.prototype, "precioUnitario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 301, minimum: 0 }),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'El subtotal debe ser un número con máximo 2 decimales' }),
    (0, class_validator_1.IsPositive)({ message: 'El subtotal debe ser mayor a 0' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El subtotal es obligatorio' }),
    __metadata("design:type", Number)
], CreateDetalleVentaDto.prototype, "subtotal", void 0);
//# sourceMappingURL=create-detalle_venta.dto.js.map