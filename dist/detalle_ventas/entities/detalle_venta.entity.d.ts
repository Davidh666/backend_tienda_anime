import { Producto } from "../../productos/entities/producto.entity";
import { Venta } from "../../ventas/entities/venta.entity";
export declare class DetalleVenta {
    id: number;
    ventaId: number;
    productoId: number;
    cantidad: number;
    precioUnitario: number;
    costoUnitario: number | null;
    subtotal: number;
    venta: Venta;
    producto: Producto;
}
