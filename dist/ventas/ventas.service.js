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
exports.VentasService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const venta_entity_1 = require("./entities/venta.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const producto_entity_1 = require("../productos/entities/producto.entity");
const detalle_venta_entity_1 = require("../detalle_ventas/entities/detalle_venta.entity");
const usuario_entity_1 = require("../usuarios/entities/usuario.entity");
let VentasService = class VentasService {
    ventasRepository;
    dataSource;
    constructor(ventasRepository, dataSource) {
        this.ventasRepository = ventasRepository;
        this.dataSource = dataSource;
    }
    async create(createVentaDto, usuarioId) {
        return this.dataSource.transaction(async (manager) => {
            const cliente = await manager.getRepository(usuario_entity_1.Usuario).findOneBy({
                id: createVentaDto.clienteId,
                estado: true,
                rol: 'CLIENTE',
            });
            if (!cliente) {
                throw new common_1.NotFoundException('El cliente no existe o está inactivo');
            }
            const detalleData = [];
            for (const item of createVentaDto.items) {
                const producto = await manager.getRepository(producto_entity_1.Producto).findOne({
                    where: { id: item.productoId, estado: true },
                    lock: { mode: 'pessimistic_write' },
                });
                if (!producto) {
                    throw new common_1.NotFoundException(`El producto ${item.productoId} no existe o está inactivo`);
                }
                if (producto.stock < item.cantidad) {
                    throw new common_1.BadRequestException(`Stock insuficiente para el producto ${producto.nombre}`);
                }
                if (producto.precioCompra === null || producto.precioCompra === undefined) {
                    throw new common_1.BadRequestException(`Registra el precio de compra de ${producto.nombre} antes de venderlo`);
                }
                const precioUnitario = Number(producto.precioVenta);
                const costoUnitario = Number(producto.precioCompra);
                const subtotal = Number((precioUnitario * item.cantidad).toFixed(2));
                detalleData.push({
                    productoId: producto.id,
                    cantidad: item.cantidad,
                    precioUnitario,
                    costoUnitario,
                    subtotal,
                });
                producto.stock -= item.cantidad;
                await manager.getRepository(producto_entity_1.Producto).save(producto);
            }
            const total = Number(detalleData.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
            this.validatePayment(createVentaDto.metodoPago, createVentaDto.montoRecibido, createVentaDto.cambio, total);
            const ventaRepository = manager.getRepository(venta_entity_1.Venta);
            const venta = await ventaRepository.save(ventaRepository.create({
                correlativo: `AK-${(0, node_crypto_1.randomBytes)(8).toString('hex').toUpperCase()}`,
                clienteId: cliente.id,
                usuarioId,
                total,
                estado: 'COMPLETADA',
                metodoPago: createVentaDto.metodoPago,
            }));
            const detalleRepository = manager.getRepository(detalle_venta_entity_1.DetalleVenta);
            await detalleRepository.save(detalleData.map((item) => detalleRepository.create({ ...item, ventaId: venta.id })));
            return ventaRepository.findOneOrFail({
                where: { id: venta.id },
                relations: {
                    cliente: true,
                    usuario: true,
                    detalles: { producto: true },
                },
            });
        });
    }
    async createPedido(createPedidoDto, clienteId) {
        return this.dataSource.transaction(async (manager) => {
            const detalleData = [];
            const productoRepository = manager.getRepository(producto_entity_1.Producto);
            for (const item of createPedidoDto.items) {
                const producto = await productoRepository.findOne({
                    where: { id: item.productoId, estado: true },
                    lock: { mode: 'pessimistic_write' },
                });
                if (!producto) {
                    throw new common_1.NotFoundException(`El producto ${item.productoId} no existe o está inactivo`);
                }
                if (producto.stock < item.cantidad) {
                    throw new common_1.BadRequestException(`Stock insuficiente para el producto ${producto.nombre}`);
                }
                if (producto.precioCompra === null || producto.precioCompra === undefined) {
                    throw new common_1.BadRequestException(`Registra el precio de compra de ${producto.nombre} antes de crear el pedido`);
                }
                const precioUnitario = Number(producto.precioVenta);
                const costoUnitario = Number(producto.precioCompra);
                const subtotal = Number((precioUnitario * item.cantidad).toFixed(2));
                detalleData.push({
                    productoId: producto.id,
                    cantidad: item.cantidad,
                    precioUnitario,
                    costoUnitario,
                    subtotal,
                });
                producto.stock -= item.cantidad;
                await productoRepository.save(producto);
            }
            const total = Number(detalleData.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
            this.validatePayment(createPedidoDto.metodoPago, createPedidoDto.montoRecibido, createPedidoDto.cambio, total);
            const ventaRepository = manager.getRepository(venta_entity_1.Venta);
            const pedido = await ventaRepository.save(ventaRepository.create({
                correlativo: `AK-${(0, node_crypto_1.randomBytes)(8).toString('hex').toUpperCase()}`,
                clienteId,
                usuarioId: null,
                total,
                estado: 'PENDIENTE',
                metodoPago: createPedidoDto.metodoPago,
            }));
            const detalleRepository = manager.getRepository(detalle_venta_entity_1.DetalleVenta);
            await detalleRepository.save(detalleData.map((item) => detalleRepository.create({ ...item, ventaId: pedido.id })));
            return ventaRepository.findOneOrFail({
                where: { id: pedido.id },
                relations: {
                    cliente: true,
                    usuario: true,
                    detalles: { producto: true },
                },
            });
        });
    }
    async findAll(usuarioId, rol) {
        return this.ventasRepository.find({
            where: rol === 'ADMINISTRADOR'
                ? {}
                : rol === 'VENDEDOR'
                    ? { usuarioId }
                    : { clienteId: usuarioId },
            relations: {
                cliente: true,
                usuario: true,
                detalles: { producto: true },
            },
            order: { fecha: 'DESC' },
        });
    }
    async reporteDiario(query) {
        const fechaActual = this.formatDateOnly(new Date());
        const fechaInicio = query.fechaInicio ?? query.fechaFin ?? fechaActual;
        const fechaFin = query.fechaFin ?? query.fechaInicio ?? fechaActual;
        if (fechaInicio > fechaFin) {
            throw new common_1.BadRequestException('La fecha inicial no puede ser posterior a la fecha final');
        }
        const fechaFinExclusiva = this.addOneDay(fechaFin);
        const estadosConfirmados = ['COMPLETADA', 'APROBADO'];
        const summaryQuery = this.ventasRepository
            .createQueryBuilder('venta')
            .select('DATE(venta.fecha)', 'fecha')
            .addSelect('COUNT(venta.id)', 'cantidadVentas')
            .addSelect('COALESCE(SUM(venta.total), 0)', 'totalVendido')
            .addSelect("COALESCE(SUM(CASE WHEN venta.metodoPago = 'EFECTIVO' THEN venta.total ELSE 0 END), 0)", 'totalEfectivo')
            .addSelect("COALESCE(SUM(CASE WHEN venta.metodoPago = 'QR' THEN venta.total ELSE 0 END), 0)", 'totalQr')
            .addSelect('COUNT(CASE WHEN venta.metodoPago IS NULL THEN 1 END)', 'ventasSinMetodo')
            .addSelect('COALESCE(SUM(CASE WHEN venta.metodoPago IS NULL THEN venta.total ELSE 0 END), 0)', 'totalSinMetodo')
            .where('venta.fecha >= CAST(:fechaInicio AS date)', { fechaInicio })
            .andWhere('venta.fecha < CAST(:fechaFin AS date)', {
            fechaFin: fechaFinExclusiva,
        })
            .andWhere('venta.estado IN (:...estadosConfirmados)', {
            estadosConfirmados,
        })
            .groupBy('DATE(venta.fecha)')
            .orderBy('DATE(venta.fecha)', 'DESC');
        const salesQuery = this.ventasRepository
            .createQueryBuilder('venta')
            .leftJoinAndSelect('venta.cliente', 'cliente')
            .leftJoinAndSelect('venta.detalles', 'detalle')
            .leftJoinAndSelect('detalle.producto', 'producto')
            .where('venta.fecha >= CAST(:fechaInicio AS date)', { fechaInicio })
            .andWhere('venta.fecha < CAST(:fechaFin AS date)', {
            fechaFin: fechaFinExclusiva,
        })
            .andWhere('venta.estado IN (:...estadosConfirmados)', {
            estadosConfirmados,
        })
            .orderBy('venta.fecha', 'DESC');
        const [summaryRows, sales] = await Promise.all([
            summaryQuery.getRawMany(),
            salesQuery.getMany(),
        ]);
        const gananciasPorDia = new Map();
        const ventasConGanancia = sales.map((venta) => {
            const detalles = venta.detalles.map((detalle) => {
                const ganancia = detalle.costoUnitario === null ||
                    detalle.costoUnitario === undefined
                    ? null
                    : this.toMoney((this.toCents(Number(detalle.precioUnitario)) -
                        this.toCents(Number(detalle.costoUnitario))) *
                        detalle.cantidad);
                return Object.assign({}, detalle, { ganancia });
            });
            const tieneCostoDesconocido = detalles.length === 0 || detalles.some((detalle) => detalle.ganancia === null);
            const ganancia = tieneCostoDesconocido
                ? null
                : this.toMoney(detalles.reduce((sum, detalle) => sum + this.toCents(Number(detalle.ganancia)), 0));
            const fecha = this.formatDateOnly(venta.fecha);
            const ganancias = gananciasPorDia.get(fecha) ?? {
                gananciaTotal: 0,
                gananciaEfectivo: 0,
                gananciaQr: 0,
                gananciaSinMetodo: 0,
                ventasSinCosto: 0,
            };
            if (ganancia === null) {
                ganancias.ventasSinCosto += 1;
            }
            else {
                ganancias.gananciaTotal = this.toMoney(this.toCents(ganancias.gananciaTotal) + this.toCents(ganancia));
                if (venta.metodoPago === venta_entity_1.MetodoPago.EFECTIVO) {
                    ganancias.gananciaEfectivo = this.toMoney(this.toCents(ganancias.gananciaEfectivo) + this.toCents(ganancia));
                }
                else if (venta.metodoPago === venta_entity_1.MetodoPago.QR) {
                    ganancias.gananciaQr = this.toMoney(this.toCents(ganancias.gananciaQr) + this.toCents(ganancia));
                }
                else {
                    ganancias.gananciaSinMetodo = this.toMoney(this.toCents(ganancias.gananciaSinMetodo) + this.toCents(ganancia));
                }
            }
            gananciasPorDia.set(fecha, ganancias);
            return Object.assign({}, venta, { detalles, ganancia });
        });
        return {
            fechaInicio,
            fechaFin,
            resumenDiario: summaryRows.map((row) => ({
                fecha: row.fecha instanceof Date
                    ? this.formatDateOnly(row.fecha)
                    : row.fecha.slice(0, 10),
                cantidadVentas: Number(row.cantidadVentas),
                totalVendido: Number(row.totalVendido),
                totalEfectivo: Number(row.totalEfectivo),
                totalQr: Number(row.totalQr),
                ventasSinMetodo: Number(row.ventasSinMetodo),
                totalSinMetodo: Number(row.totalSinMetodo),
                ...(gananciasPorDia.get(row.fecha instanceof Date
                    ? this.formatDateOnly(row.fecha)
                    : row.fecha.slice(0, 10)) ?? {
                    gananciaTotal: 0,
                    gananciaEfectivo: 0,
                    gananciaQr: 0,
                    gananciaSinMetodo: 0,
                    ventasSinCosto: 0,
                }),
            })),
            ventas: ventasConGanancia,
        };
    }
    async findOne(id, usuarioId, rol) {
        const venta = await this.ventasRepository.findOne({
            where: {
                id,
                ...(rol === 'VENDEDOR'
                    ? { usuarioId }
                    : rol === 'CLIENTE'
                        ? { clienteId: usuarioId }
                        : {}),
            },
            relations: {
                cliente: true,
                usuario: true,
                detalles: { producto: true },
            },
        });
        if (!venta) {
            throw new common_1.NotFoundException('La venta no existe');
        }
        return venta;
    }
    async updateEstado(id, updateVentaEstadoDto) {
        return this.dataSource.transaction(async (manager) => {
            const ventaRepository = manager.getRepository(venta_entity_1.Venta);
            const venta = await ventaRepository.findOne({
                where: { id },
                lock: { mode: 'pessimistic_write' },
            });
            if (!venta) {
                throw new common_1.NotFoundException('El pedido no existe');
            }
            if (venta.estado !== 'PENDIENTE') {
                throw new common_1.ConflictException('Solo se pueden resolver pedidos pendientes');
            }
            if (updateVentaEstadoDto.estado === 'RECHAZADO' &&
                venta.usuarioId === null &&
                venta.clienteId !== null) {
                const productoRepository = manager.getRepository(producto_entity_1.Producto);
                const detalles = await manager
                    .getRepository(detalle_venta_entity_1.DetalleVenta)
                    .findBy({ ventaId: id });
                for (const detalle of detalles) {
                    const producto = await productoRepository.findOne({
                        where: { id: detalle.productoId },
                        lock: { mode: 'pessimistic_write' },
                    });
                    if (!producto) {
                        throw new common_1.NotFoundException(`No se puede liberar el stock del producto ${detalle.productoId}`);
                    }
                    producto.stock += detalle.cantidad;
                    await productoRepository.save(producto);
                }
            }
            venta.estado = updateVentaEstadoDto.estado;
            await ventaRepository.save(venta);
            return ventaRepository.findOneOrFail({
                where: { id },
                relations: {
                    cliente: true,
                    usuario: true,
                    detalles: { producto: true },
                },
            });
        });
    }
    async update(id, updateVentaDto) {
        const venta = await this.ventasRepository.findOneBy({ id });
        if (!venta)
            throw new common_1.NotFoundException('La venta no existe');
        if (this.isCustomerOrder(venta)) {
            throw new common_1.ConflictException('Los pedidos de clientes deben aprobarse o rechazarse por su endpoint de estado');
        }
        Object.assign(venta, updateVentaDto);
        return this.ventasRepository.save(venta);
    }
    async remove(id) {
        const venta = await this.ventasRepository.findOneBy({ id });
        if (!venta)
            throw new common_1.NotFoundException('La venta no existe');
        if (this.isCustomerOrder(venta) && venta.estado === 'PENDIENTE') {
            throw new common_1.ConflictException('Rechaza el pedido pendiente antes de eliminarlo para liberar el stock');
        }
        return this.ventasRepository.remove(venta);
    }
    isCustomerOrder(venta) {
        return (venta.usuarioId === null &&
            venta.clienteId !== null &&
            ['PENDIENTE', 'APROBADO', 'RECHAZADO'].includes(venta.estado));
    }
    formatDateOnly(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
    addOneDay(date) {
        const [year, month, day] = date.split('-').map(Number);
        const nextDate = new Date(Date.UTC(year, month - 1, day + 1));
        return nextDate.toISOString().slice(0, 10);
    }
    toCents(value) {
        return Math.round(value * 100);
    }
    toMoney(valueInCents) {
        return Number((valueInCents / 100).toFixed(2));
    }
    validatePayment(metodoPago, montoRecibido, cambio, total) {
        const totalEnCentavos = Math.round(total * 100);
        const montoRecibidoEnCentavos = Math.round(montoRecibido * 100);
        const cambioEnCentavos = Math.round(cambio * 100);
        const cambioEsperado = montoRecibidoEnCentavos - totalEnCentavos;
        if (cambioEsperado < 0 || cambioEnCentavos !== cambioEsperado) {
            throw new common_1.BadRequestException('El monto recibido y el cambio no coinciden con el total de la venta');
        }
        if (metodoPago === venta_entity_1.MetodoPago.QR &&
            (montoRecibidoEnCentavos !== totalEnCentavos || cambioEnCentavos !== 0)) {
            throw new common_1.BadRequestException('El pago QR debe corresponder al total exacto de la venta');
        }
    }
};
exports.VentasService = VentasService;
exports.VentasService = VentasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(venta_entity_1.Venta)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.DataSource])
], VentasService);
//# sourceMappingURL=ventas.service.js.map