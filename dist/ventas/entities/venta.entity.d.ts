import { Usuario } from '../../usuarios/entities/usuario.entity';
import { DetalleVenta } from '../../detalle_ventas/entities/detalle_venta.entity';
export type VentaEstado = 'PENDIENTE' | 'APROBADO' | 'RECHAZADO' | 'COMPLETADA' | 'ANULADA';
export declare enum MetodoPago {
    EFECTIVO = "EFECTIVO",
    QR = "QR"
}
export declare class Venta {
    id: number;
    correlativo: string;
    fecha: Date;
    total: number;
    clienteId: number | null;
    usuarioId: number | null;
    estado: VentaEstado;
    metodoPago: MetodoPago | null;
    cliente: Usuario | null;
    usuario: Usuario | null;
    detalles: DetalleVenta[];
}
