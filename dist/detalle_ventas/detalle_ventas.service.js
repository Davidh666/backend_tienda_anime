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
exports.DetalleVentasService = void 0;
const common_1 = require("@nestjs/common");
const detalle_venta_entity_1 = require("./entities/detalle_venta.entity");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let DetalleVentasService = class DetalleVentasService {
    detalleVentasRepository;
    constructor(detalleVentasRepository) {
        this.detalleVentasRepository = detalleVentasRepository;
    }
    async create(createDetalleVentaDto) {
        let detalleVenta = this.detalleVentasRepository.create(createDetalleVentaDto);
        return this.detalleVentasRepository.save(detalleVenta);
    }
    async findAll() {
        return this.detalleVentasRepository.find();
    }
    async findOne(id) {
        const detalleVenta = await this.detalleVentasRepository.findOneBy({ id });
        if (!detalleVenta)
            throw new common_1.NotFoundException('El detalle de venta no existe');
        return detalleVenta;
    }
    async update(id, updateDetalleVentaDto) {
        const detalleVenta = await this.findOne(id);
        Object.assign(detalleVenta, updateDetalleVentaDto);
        return this.detalleVentasRepository.save(detalleVenta);
    }
    async remove(id) {
        const detalleVenta = await this.findOne(id);
        return this.detalleVentasRepository.remove(detalleVenta);
    }
};
exports.DetalleVentasService = DetalleVentasService;
exports.DetalleVentasService = DetalleVentasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(detalle_venta_entity_1.DetalleVenta)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DetalleVentasService);
//# sourceMappingURL=detalle_ventas.service.js.map