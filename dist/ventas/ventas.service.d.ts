import { CreateVentaDto } from './dto/create-venta.dto';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { GetReporteDiarioDto } from './dto/get-reporte-diario.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { UpdateVentaEstadoDto } from './dto/update-venta-estado.dto';
import { Venta } from './entities/venta.entity';
import { DataSource, Repository } from 'typeorm';
import { DetalleVenta } from '../detalle_ventas/entities/detalle_venta.entity';
import type { UserRole } from '../auth/interfaces/user-role.interface';
type DetalleVentaConGanancia = DetalleVenta & {
    ganancia: number | null;
};
type VentaConGanancia = Omit<Venta, 'detalles'> & {
    ganancia: number | null;
    detalles: DetalleVentaConGanancia[];
};
export interface ReporteDiario {
    fechaInicio: string;
    fechaFin: string;
    resumenDiario: Array<{
        fecha: string;
        cantidadVentas: number;
        totalVendido: number;
        totalEfectivo: number;
        totalQr: number;
        ventasSinMetodo: number;
        totalSinMetodo: number;
        gananciaTotal: number;
        gananciaEfectivo: number;
        gananciaQr: number;
        gananciaSinMetodo: number;
        ventasSinCosto: number;
    }>;
    ventas: VentaConGanancia[];
}
export declare class VentasService {
    private ventasRepository;
    private dataSource;
    constructor(ventasRepository: Repository<Venta>, dataSource: DataSource);
    create(createVentaDto: CreateVentaDto, usuarioId: number): Promise<Venta>;
    createPedido(createPedidoDto: CreatePedidoDto, clienteId: number): Promise<Venta>;
    findAll(usuarioId: number, rol: UserRole): Promise<Venta[]>;
    reporteDiario(query: GetReporteDiarioDto): Promise<ReporteDiario>;
    findOne(id: number, usuarioId: number, rol: UserRole): Promise<Venta>;
    updateEstado(id: number, updateVentaEstadoDto: UpdateVentaEstadoDto): Promise<Venta>;
    update(id: number, updateVentaDto: UpdateVentaDto): Promise<Venta>;
    remove(id: number): Promise<Venta>;
    private isCustomerOrder;
    private formatDateOnly;
    private addOneDay;
    private toCents;
    private toMoney;
    private validatePayment;
}
export {};
