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
exports.ComprasService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const producto_entity_1 = require("../productos/entities/producto.entity");
const proveedor_entity_1 = require("../proveedores/entities/proveedor.entity");
const compra_entity_1 = require("./entities/compra.entity");
const detalle_compra_entity_1 = require("./entities/detalle-compra.entity");
let ComprasService = class ComprasService {
    comprasRepository;
    dataSource;
    constructor(comprasRepository, dataSource) {
        this.comprasRepository = comprasRepository;
        this.dataSource = dataSource;
    }
    async create(dto, usuarioId) {
        return this.dataSource.transaction(async (manager) => {
            const proveedor = await manager.getRepository(proveedor_entity_1.Proveedor).findOneBy({
                id: dto.proveedorId,
                estado: true,
            });
            if (!proveedor) {
                throw new common_1.NotFoundException('El proveedor no existe o está inactivo');
            }
            const productoRepository = manager.getRepository(producto_entity_1.Producto);
            const detalleData = [];
            for (const item of dto.items) {
                const producto = await productoRepository.findOne({
                    where: { id: item.productoId, estado: true },
                    lock: { mode: 'pessimistic_write' },
                });
                if (!producto) {
                    throw new common_1.NotFoundException(`El producto ${item.productoId} no existe o está inactivo`);
                }
                const costoUnitario = Number(item.costoUnitario);
                const subtotal = Number((costoUnitario * item.cantidad).toFixed(2));
                detalleData.push({
                    productoId: producto.id,
                    cantidad: item.cantidad,
                    costoUnitario,
                    subtotal,
                });
                producto.stock += item.cantidad;
                await productoRepository.save(producto);
            }
            const total = Number(detalleData.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
            if (!Number.isFinite(total) || total > 99999999.99) {
                throw new common_1.BadRequestException('El total de la compra supera el límite permitido');
            }
            const compraRepository = manager.getRepository(compra_entity_1.Compra);
            const compra = await compraRepository.save(compraRepository.create({
                correlativo: `CMP-${(0, node_crypto_1.randomBytes)(8).toString('hex').toUpperCase()}`,
                proveedorId: proveedor.id,
                usuarioId,
                total,
                estado: 'COMPLETADA',
            }));
            const detalleRepository = manager.getRepository(detalle_compra_entity_1.DetalleCompra);
            await detalleRepository.save(detalleData.map((item) => detalleRepository.create({ ...item, compraId: compra.id })));
            return this.findOneWith(manager, compra.id);
        });
    }
    findAll() {
        return this.comprasRepository.find({
            relations: {
                proveedor: true,
                usuario: true,
                detalles: { producto: true },
            },
            order: { fecha: 'DESC' },
        });
    }
    async findOne(id) {
        const compra = await this.comprasRepository.findOne({
            where: { id },
            relations: {
                proveedor: true,
                usuario: true,
                detalles: { producto: true },
            },
        });
        if (!compra)
            throw new common_1.NotFoundException('La compra no existe');
        return compra;
    }
    async cancel(id) {
        return this.dataSource.transaction(async (manager) => {
            const compraRepository = manager.getRepository(compra_entity_1.Compra);
            const compra = await compraRepository.findOne({
                where: { id },
                lock: { mode: 'pessimistic_write' },
            });
            if (!compra)
                throw new common_1.NotFoundException('La compra no existe');
            if (compra.estado !== 'COMPLETADA') {
                throw new common_1.ConflictException('Solo se pueden anular compras completadas');
            }
            const detalles = await manager
                .getRepository(detalle_compra_entity_1.DetalleCompra)
                .findBy({ compraId: compra.id });
            const productoRepository = manager.getRepository(producto_entity_1.Producto);
            for (const detalle of detalles) {
                const producto = await productoRepository.findOne({
                    where: { id: detalle.productoId },
                    lock: { mode: 'pessimistic_write' },
                });
                if (!producto) {
                    throw new common_1.NotFoundException(`No se puede ajustar el stock del producto ${detalle.productoId}`);
                }
                if (producto.stock < detalle.cantidad) {
                    throw new common_1.ConflictException(`No se puede anular la compra: stock insuficiente para retirar ${detalle.cantidad} unidades de ${producto.nombre}`);
                }
                producto.stock -= detalle.cantidad;
                await productoRepository.save(producto);
            }
            compra.estado = 'ANULADA';
            await compraRepository.save(compra);
            return this.findOneWith(manager, compra.id);
        });
    }
    findOneWith(manager, id) {
        return manager.getRepository(compra_entity_1.Compra).findOneOrFail({
            where: { id },
            relations: {
                proveedor: true,
                usuario: true,
                detalles: { producto: true },
            },
        });
    }
};
exports.ComprasService = ComprasService;
exports.ComprasService = ComprasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(compra_entity_1.Compra)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.DataSource])
], ComprasService);
//# sourceMappingURL=compras.service.js.map