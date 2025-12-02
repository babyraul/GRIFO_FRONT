import {cfetch} from "../helpers/wrappers";
import {convertObjToQueryParams} from "../helpers/utils";

export default class ProductoService {

    async filtrarProds(bodyParams, queryParams = {}) {
        const config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            url: `/api/productos/filter?${convertObjToQueryParams(queryParams)}`,
            body: JSON.stringify(bodyParams),
            method: "POST"
        }
        return await cfetch(config)
    }

    async obtenerVentasPorSucursalPeriodo(IdSucursal, FechaInicio, FechaFin) {
        const config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            url: `/api/productos/ventas-sucursal-periodo`,
            body: JSON.stringify({
                IdSucursal,
                FechaInicio,
                FechaFin
            }),
            method: "POST"
        }
        return await cfetch(config);
    }

    async filtrarSucursalesProds(bodyParams) {
        // ... código existente (NO MODIFICAR)
        const sucursalesReq= await fetch('/api/configFactElectronica/SucursalEmpresa');

        if (!sucursalesReq.ok) {
            return [];
        }

        const sucursales = await sucursalesReq.json();

        const tasks = sucursales.map(async sucursal => this.filtrarProds(bodyParams, {idSucursal: sucursal.IdSucursal}))

        const sucursalesProds = await Promise.all(tasks);

        const productos = {};

        let pages = 0;

        sucursalesProds.forEach((x, index) => {

            if (x.pages > pages) {
                pages = x.pages
            }

            x.productos.forEach(p => {
                if (!(p.nombre in productos)) {
                    productos[p.nombre] = {
                        nombre: p.nombre,
                        codigo: p.codigo,
                        CodigoBarra: p.CodigoBarra
                    }

                    sucursales.forEach(sucursal => {
                        productos[p.nombre][`Sucursal${sucursal.IdSucursal}`] = 0;
                    })
                }

                productos[p.nombre][`Sucursal${sucursales[index].IdSucursal}`] = p.sdcc
            })
        })

        return {
            productos: Object.values(productos),
            pages
        }
    }

    // NUEVA FUNCIÓN PARA VENTAS POR SUCURSAL
    async obtenerVentasSucursalesProds(fechaInicio, fechaFin) {
        try {
            // 1. Obtener lista de sucursales
            const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');
            
            if (!sucursalesReq.ok) {
                throw new Error('Error al obtener sucursales');
            }

            const sucursales = await sucursalesReq.json();

            // 2. Obtener ventas para cada sucursal
            const tasksVentas = sucursales.map(async sucursal => {
                const ventas = await this.obtenerVentasPorSucursalPeriodo(
                    sucursal.IdSucursal,
                    fechaInicio,
                    fechaFin
                );
                return {
                    sucursalId: sucursal.IdSucursal,
                    sucursalNombre: sucursal.Nombre,
                    ventas: Array.isArray(ventas) ? ventas : []
                };
            });

            const resultadosVentas = await Promise.all(tasksVentas);

            // 3. Combinar todos los productos con sus ventas por sucursal
            const productosVentas = {};
            const productosInfo = {}; // Para mantener info adicional de productos

            resultadosVentas.forEach(resultado => {
                const { sucursalId, sucursalNombre, ventas } = resultado;
                
                ventas.forEach(venta => {
                    const clave = venta.Codigo || venta.IdProducto;
                    
                    if (!productosVentas[clave]) {
                        productosVentas[clave] = {
                            codigo: venta.Codigo,
                            nombre: venta.Producto,
                            IdProducto: venta.IdProducto,
                            // Inicializar todas las sucursales
                            ...sucursales.reduce((acc, s) => {
                                acc[`Sucursal${s.IdSucursal}_Cantidad`] = 0;
                                acc[`Sucursal${s.IdSucursal}_Total`] = 0;
                                acc[`Sucursal${s.IdSucursal}_Ventas`] = 0;
                                return acc;
                            }, {})
                        };
                    }
                    
                    // Asignar valores para esta sucursal
                    productosVentas[clave][`Sucursal${sucursalId}_Cantidad`] = parseFloat(venta.CantidadVendida);
                    productosVentas[clave][`Sucursal${sucursalId}_Total`] = parseFloat(venta.TotalVendido);
                    productosVentas[clave][`Sucursal${sucursalId}_Ventas`] = parseInt(venta.NumeroVentas);
                });
            });

            // 4. Convertir a array y calcular totales
            const productosArray = Object.values(productosVentas).map(producto => {
                // Calcular totales generales
                const totalCantidad = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_Cantidad`] || 0), 0);
                
                const totalMonto = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_Total`] || 0), 0);
                
                const totalVentas = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_Ventas`] || 0), 0);

                return {
                    ...producto,
                    totalCantidad,
                    totalMonto,
                    totalVentas
                };
            });

            return {
                productos: productosArray,
                sucursales: sucursales,
                periodo: {
                    fechaInicio,
                    fechaFin
                }
            };

        } catch (error) {
            console.error('Error en obtenerVentasSucursalesProds:', error);
            throw error;
        }
    }

    // FUNCIÓN ALTERNATIVA: Combinar stock actual con ventas del período
    async obtenerStockConVentas(fechaInicio, fechaFin, bodyParams = {}) {
        try {
            // Obtener stock actual
            const stockData = await this.filtrarSucursalesProds(bodyParams);
            
            // Obtener ventas del período
            const ventasData = await this.obtenerVentasSucursalesProds(fechaInicio, fechaFin);
            
            // Combinar datos
            const productosCombinados = stockData.productos.map(productoStock => {
                // Buscar ventas para este producto
                const productoVentas = ventasData.productos.find(
                    pv => pv.codigo === productoStock.codigo
                );
                
                if (productoVentas) {
                    // Combinar stock con ventas
                    return {
                        ...productoStock,
                        ...productoVentas
                    };
                }
                
                // Si no hay ventas, devolver solo stock
                return {
                    ...productoStock,
                    totalCantidad: 0,
                    totalMonto: 0,
                    totalVentas: 0
                };
            });

            return {
                productos: productosCombinados,
                sucursales: ventasData.sucursales || [],
                periodo: ventasData.periodo,
                pages: stockData.pages
            };

        } catch (error) {
            console.error('Error en obtenerStockConVentas:', error);
            throw error;
        }
    }
}