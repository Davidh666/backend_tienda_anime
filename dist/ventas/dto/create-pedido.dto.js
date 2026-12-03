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
exports.CreatePedidoDto = void 0;
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const create_venta_dto_1 = require("./create-venta.dto");
const venta_entity_1 = require("../entities/venta.entity");
class CreatePedidoDto {
    metodoPago;
    montoRecibido;
    cambio;
    items;
}
exports.CreatePedidoDto = CreatePedidoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: venta_entity_1.MetodoPago, description: 'Método de pago del pedido.' }),
    (0, class_validator_1.IsEnum)(venta_entity_1.MetodoPago, { message: 'El método de pago no es válido' }),
    __metadata("design:type", String)
], CreatePedidoDto.prototype, "metodoPago", void 0);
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
], CreatePedidoDto.prototype, "montoRecibido", void 0);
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
], CreatePedidoDto.prototype, "cambio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => create_venta_dto_1.CreateVentaItemDto,
        isArray: true,
        description: 'Productos y cantidades solicitados por el cliente.',
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'El pedido debe incluir al menos un producto' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_venta_dto_1.CreateVentaItemDto),
    __metadata("design:type", Array)
], CreatePedidoDto.prototype, "items", void 0);
//# sourceMappingURL=create-pedido.dto.js.map