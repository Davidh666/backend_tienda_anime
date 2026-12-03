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
exports.CreateVentaDto = exports.CreateVentaItemDto = void 0;
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const venta_entity_1 = require("../entities/venta.entity");
class CreateVentaItemDto {
    productoId;
    cantidad;
}
exports.CreateVentaItemDto = CreateVentaItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12, description: 'ID del producto.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'El ID del producto debe ser un número entero' }),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateVentaItemDto.prototype, "productoId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, minimum: 1, description: 'Unidades solicitadas.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'La cantidad debe ser un número entero' }),
    (0, class_validator_1.IsPositive)({ message: 'La cantidad debe ser mayor a cero' }),
    __metadata("design:type", Number)
], CreateVentaItemDto.prototype, "cantidad", void 0);
class CreateVentaDto {
    clienteId;
    metodoPago;
    montoRecibido;
    cambio;
    items;
}
exports.CreateVentaDto = CreateVentaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3, description: 'ID del usuario con rol CLIENTE.' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'El ID del cliente debe ser un número entero' }),
    (0, class_validator_1.IsPositive)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'El cliente es obligatorio' }),
    __metadata("design:type", Number)
], CreateVentaDto.prototype, "clienteId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: venta_entity_1.MetodoPago, description: 'Método de pago de la venta.' }),
    (0, class_validator_1.IsEnum)(venta_entity_1.MetodoPago, { message: 'El método de pago no es válido' }),
    __metadata("design:type", String)
], CreateVentaDto.prototype, "metodoPago", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 30,
        minimum: 0,
        description: 'Monto recibido, en bolivianos.',
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateVentaDto.prototype, "montoRecibido", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 5,
        minimum: 0,
        description: 'Cambio entregado, en bolivianos.',
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateVentaDto.prototype, "cambio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => CreateVentaItemDto,
        isArray: true,
        description: 'Productos y cantidades; los precios se resuelven en el servidor.',
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'La venta debe incluir al menos un producto' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreateVentaItemDto),
    __metadata("design:type", Array)
], CreateVentaDto.prototype, "items", void 0);
//# sourceMappingURL=create-venta.dto.js.map