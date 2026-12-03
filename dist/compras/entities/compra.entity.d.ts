import { Proveedor } from '../../proveedores/entities/proveedor.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { DetalleCompra } from './detalle-compra.entity';
export type CompraEstado = 'COMPLETADA' | 'ANULADA';
export declare class Compra {
    id: number;
    correlativo: string;
    fecha: Date;
    total: number;
    proveedorId: number;
    usuarioId: number;
    estado: CompraEstado;
    proveedor: Proveedor;
    usuario: Usuario;
    detalles: DetalleCompra[];
}
