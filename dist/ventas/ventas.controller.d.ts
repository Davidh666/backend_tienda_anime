import type { Request } from 'express';
import { VentasService } from './ventas.service';
import { CreateVentaDto } from './dto/create-venta.dto';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { GetReporteDiarioDto } from './dto/get-reporte-diario.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { UpdateVentaEstadoDto } from './dto/update-venta-estado.dto';
import type { Usuario } from '../usuarios/entities/usuario.entity';
import { Venta } from './entities/venta.entity';
import { DetalleVenta } from '../detalle_ventas/entities/detalle_venta.entity';
import { Producto } from '../productos/entities/producto.entity';
type AuthenticatedRequest = Request & {
    user: Usuario;
};
export declare class VentasController {
    private readonly ventasService;
    constructor(ventasService: VentasService);
    create(createVentaDto: CreateVentaDto, request: AuthenticatedRequest): Promise<Omit<Venta, "detalles"> & {
        detalles: Array<Omit<DetalleVenta, "costoUnitario" | "producto"> & {
            producto: Omit<Producto, "precioCompra">;
        }>;
    }>;
    findAll(request: AuthenticatedRequest): Promise<(Omit<Venta, "detalles"> & {
        detalles: Array<Omit<DetalleVenta, "costoUnitario" | "producto"> & {
            producto: Omit<Producto, "precioCompra">;
        }>;
    })[]>;
    reporteDiario(query: GetReporteDiarioDto): Promise<import("./ventas.service").ReporteDiario>;
    createPedido(createPedidoDto: CreatePedidoDto, request: AuthenticatedRequest): Promise<Omit<Venta, "detalles"> & {
        detalles: Array<Omit<DetalleVenta, "costoUnitario" | "producto"> & {
            producto: Omit<Producto, "precioCompra">;
        }>;
    }>;
    findOne(id: string, request: AuthenticatedRequest): Promise<Omit<Venta, "detalles"> & {
        detalles: Array<Omit<DetalleVenta, "costoUnitario" | "producto"> & {
            producto: Omit<Producto, "precioCompra">;
        }>;
    }>;
    update(id: string, updateVentaDto: UpdateVentaDto): Promise<Venta>;
    updateEstado(id: string, updateVentaEstadoDto: UpdateVentaEstadoDto, request: AuthenticatedRequest): Promise<Omit<Venta, "detalles"> & {
        detalles: Array<Omit<DetalleVenta, "costoUnitario" | "producto"> & {
            producto: Omit<Producto, "precioCompra">;
        }>;
    }>;
    remove(id: string): Promise<Venta>;
    private forSalesRole;
    private withoutCosts;
}
export {};
