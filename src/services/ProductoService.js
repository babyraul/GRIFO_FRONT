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
        };
        return await cfetch(config);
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
        };
        return await cfetch(config);
    }

    async obtenerComprasPorSucursalPeriodo(IdSucursal, FechaInicio, FechaFin) {
        const config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            url: `/api/productos/compras-sucursal-periodo`,
            body: JSON.stringify({
                IdSucursal,
                FechaInicio,
                FechaFin
            }),
            method: "POST"
        };
        return await cfetch(config);
    }

    async filtrarSucursalesProds(bodyParams) {
        const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');

        if (!sucursalesReq.ok) {
            return [];
        }

        const sucursales = await sucursalesReq.json();

        const tasks = sucursales.map(async sucursal => this.filtrarProds(bodyParams, {idSucursal: sucursal.IdSucursal}));

        const sucursalesProds = await Promise.all(tasks);

        const productos = {};

        let pages = 0;

        sucursalesProds.forEach((x, index) => {

            if (x.pages > pages) {
                pages = x.pages;
            }

            x.productos.forEach(p => {
                if (!(p.nombre in productos)) {
                    productos[p.nombre] = {
                        nombre: p.nombre,
                        codigo: p.codigo,
                        CodigoBarra: p.CodigoBarra
                    };

                    sucursales.forEach(sucursal => {
                        productos[p.nombre][`Sucursal${sucursal.IdSucursal}`] = 0;
                    });
                }

                productos[p.nombre][`Sucursal${sucursales[index].IdSucursal}`] = p.sdcc;
            });
        });

        return {
            productos: Object.values(productos),
            pages: pages,
            sucursales: sucursales
        };
    }

    async obtenerVentasSucursalesProds(fechaInicio, fechaFin) {
        try {
            const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');
            
            if (!sucursalesReq.ok) {
                throw new Error('Error al obtener sucursales');
            }

            const sucursales = await sucursalesReq.json();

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

            const productosVentas = {};

            resultadosVentas.forEach(resultado => {
                const { sucursalId, ventas } = resultado;
                
                ventas.forEach(venta => {
                    const clave = venta.Codigo || venta.IdProducto;
                    
                    if (!productosVentas[clave]) {
                        productosVentas[clave] = {
                            codigo: venta.Codigo,
                            nombre: venta.Producto,
                            IdProducto: venta.IdProducto,
                            ...sucursales.reduce((acc, s) => {
                                acc[`Sucursal${s.IdSucursal}_Cantidad`] = 0;
                                acc[`Sucursal${s.IdSucursal}_Total`] = 0;
                                acc[`Sucursal${s.IdSucursal}_Ventas`] = 0;
                                return acc;
                            }, {})
                        };
                    }
                    
                    productosVentas[clave][`Sucursal${sucursalId}_Cantidad`] = parseFloat(venta.CantidadVendida);
                    productosVentas[clave][`Sucursal${sucursalId}_Total`] = parseFloat(venta.TotalVendido);
                    productosVentas[clave][`Sucursal${sucursalId}_Ventas`] = parseInt(venta.NumeroVentas);
                });
            });

            const productosArray = Object.values(productosVentas).map(producto => {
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

    async obtenerComprasSucursalesProds(fechaInicio, fechaFin) {
        try {
            const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');
            
            if (!sucursalesReq.ok) {
                throw new Error('Error al obtener sucursales');
            }

            const sucursales = await sucursalesReq.json();

            const tasksCompras = sucursales.map(async sucursal => {
                const compras = await this.obtenerComprasPorSucursalPeriodo(
                    sucursal.IdSucursal,
                    fechaInicio,
                    fechaFin
                );
                return {
                    sucursalId: sucursal.IdSucursal,
                    sucursalNombre: sucursal.Nombre,
                    compras: Array.isArray(compras) ? compras : []
                };
            });

            const resultadosCompras = await Promise.all(tasksCompras);

            const productosCompras = {};

            resultadosCompras.forEach(resultado => {
                const { sucursalId, compras } = resultado;
                
                compras.forEach(compra => {
                    const clave = compra.Codigo || compra.IdProducto;
                    
                    if (!productosCompras[clave]) {
                        productosCompras[clave] = {
                            codigo: compra.Codigo,
                            nombre: compra.Producto,
                            IdProducto: compra.IdProducto,
                            ...sucursales.reduce((acc, s) => {
                                acc[`Sucursal${s.IdSucursal}_CompraCantidad`] = 0;
                                acc[`Sucursal${s.IdSucursal}_CompraTotal`] = 0;
                                acc[`Sucursal${s.IdSucursal}_Compras`] = 0;
                                return acc;
                            }, {})
                        };
                    }
                    
                    productosCompras[clave][`Sucursal${sucursalId}_CompraCantidad`] = parseFloat(compra.CantidadComprada);
                    productosCompras[clave][`Sucursal${sucursalId}_CompraTotal`] = parseFloat(compra.TotalComprado);
                    productosCompras[clave][`Sucursal${sucursalId}_Compras`] = parseInt(compra.NumeroCompras);
                });
            });

            const productosArray = Object.values(productosCompras).map(producto => {
                const totalCompraCantidad = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_CompraCantidad`] || 0), 0);
                
                const totalCompraMonto = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_CompraTotal`] || 0), 0);
                
                const totalCompras = sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}_Compras`] || 0), 0);

                return {
                    ...producto,
                    totalCompraCantidad,
                    totalCompraMonto,
                    totalCompras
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
            console.error('Error en obtenerComprasSucursalesProds:', error);
            throw error;
        }
    }

    async obtenerStockVentasCompras(fechaInicio, fechaFin, bodyParams = {}) {
        try {
            const stockData = await this.filtrarSucursalesProds(bodyParams);
            
            const ventasData = await this.obtenerVentasSucursalesProds(fechaInicio, fechaFin);
            
            const comprasData = await this.obtenerComprasSucursalesProds(fechaInicio, fechaFin);

            const productosCombinados = stockData.productos.map(productoStock => {
                const resultado = { ...productoStock };
                
                const productoVentas = ventasData.productos.find(
                    pv => pv.codigo === productoStock.codigo
                );
                
                if (productoVentas) {
                    Object.keys(productoVentas).forEach(key => {
                        if (!resultado[key]) {
                            resultado[key] = productoVentas[key];
                        }
                    });
                } else {
                    if (ventasData.sucursales && ventasData.sucursales.forEach) {
                        ventasData.sucursales.forEach(s => {
                            resultado[`Sucursal${s.IdSucursal}_Cantidad`] = 0;
                            resultado[`Sucursal${s.IdSucursal}_Total`] = 0;
                            resultado[`Sucursal${s.IdSucursal}_Ventas`] = 0;
                        });
                    }
                    resultado.totalCantidad = 0;
                    resultado.totalMonto = 0;
                    resultado.totalVentas = 0;
                }
                
                const productoCompras = comprasData.productos.find(
                    pc => pc.codigo === productoStock.codigo
                );
                
                if (productoCompras) {
                    Object.keys(productoCompras).forEach(key => {
                        if (!resultado[key]) {
                            resultado[key] = productoCompras[key];
                        }
                    });
                } else {
                    if (comprasData.sucursales && comprasData.sucursales.forEach) {
                        comprasData.sucursales.forEach(s => {
                            resultado[`Sucursal${s.IdSucursal}_CompraCantidad`] = 0;
                            resultado[`Sucursal${s.IdSucursal}_CompraTotal`] = 0;
                            resultado[`Sucursal${s.IdSucursal}_Compras`] = 0;
                        });
                    }
                    resultado.totalCompraCantidad = 0;
                    resultado.totalCompraMonto = 0;
                    resultado.totalCompras = 0;
                }

                return resultado;
            });

            const productosSoloCompras = comprasData.productos.filter(
                pc => !stockData.productos.some(ps => ps.codigo === pc.codigo)
            );

            const productosSoloVentas = ventasData.productos.filter(
                pv => !stockData.productos.some(ps => ps.codigo === pv.codigo) &&
                      !productosSoloCompras.some(pc => pc.codigo === pv.codigo)
            );

            const todosProductos = [
                ...productosCombinados,
                ...productosSoloCompras.map(pc => {
                    const producto = {
                        ...pc,
                        ...(stockData.sucursales && stockData.sucursales.reduce ? stockData.sucursales.reduce((acc, s) => {
                            acc[`Sucursal${s.IdSucursal}`] = 0;
                            return acc;
                        }, {}) : {})
                    };
                    
                    if (!ventasData.productos.some(pv => pv.codigo === pc.codigo)) {
                        producto.totalCantidad = 0;
                        producto.totalMonto = 0;
                        producto.totalVentas = 0;
                        if (ventasData.sucursales && ventasData.sucursales.forEach) {
                            ventasData.sucursales.forEach(s => {
                                producto[`Sucursal${s.IdSucursal}_Cantidad`] = 0;
                                producto[`Sucursal${s.IdSucursal}_Total`] = 0;
                                producto[`Sucursal${s.IdSucursal}_Ventas`] = 0;
                            });
                        }
                    }
                    
                    return producto;
                }),
                ...productosSoloVentas.map(pv => {
                    const producto = {
                        ...pv,
                        ...(stockData.sucursales && stockData.sucursales.reduce ? stockData.sucursales.reduce((acc, s) => {
                            acc[`Sucursal${s.IdSucursal}`] = 0;
                            return acc;
                        }, {}) : {})
                    };
                    
                    if (!comprasData.productos.some(pc => pc.codigo === pv.codigo)) {
                        producto.totalCompraCantidad = 0;
                        producto.totalCompraMonto = 0;
                        producto.totalCompras = 0;
                        if (comprasData.sucursales && comprasData.sucursales.forEach) {
                            comprasData.sucursales.forEach(s => {
                                producto[`Sucursal${s.IdSucursal}_CompraCantidad`] = 0;
                                producto[`Sucursal${s.IdSucursal}_CompraTotal`] = 0;
                                producto[`Sucursal${s.IdSucursal}_Compras`] = 0;
                            });
                        }
                    }
                    
                    return producto;
                })
            ];

            return {
                productos: todosProductos,
                sucursales: stockData.sucursales || ventasData.sucursales || comprasData.sucursales || [],
                periodo: {
                    fechaInicio,
                    fechaFin
                },
                pages: stockData.pages || 1
            };

        } catch (error) {
            console.error('Error en obtenerStockVentasCompras:', error);
            throw error;
        }
    }

    async obtenerBalanceProductos(fechaInicio, fechaFin, bodyParams = {}) {
        try {
            const data = await this.obtenerStockVentasCompras(fechaInicio, fechaFin, bodyParams);
            
            const productosConBalance = data.productos.map(producto => {
                const resultado = { ...producto };
                
                if (data.sucursales && data.sucursales.forEach) {
                    data.sucursales.forEach(s => {
                        const stockActual = producto[`Sucursal${s.IdSucursal}`] || 0;
                        const compras = producto[`Sucursal${s.IdSucursal}_CompraCantidad`] || 0;
                        const ventas = producto[`Sucursal${s.IdSucursal}_Cantidad`] || 0;
                        
                        resultado[`Sucursal${s.IdSucursal}_Balance`] = stockActual + compras - ventas;
                        
                        resultado[`Sucursal${s.IdSucursal}_Diferencia`] = compras - ventas;
                    });
                }
                
                const totalStock = data.sucursales ? data.sucursales.reduce((sum, s) => 
                    sum + (producto[`Sucursal${s.IdSucursal}`] || 0), 0) : 0;
                const totalCompras = producto.totalCompraCantidad || 0;
                const totalVentas = producto.totalCantidad || 0;
                
                resultado.totalBalance = totalStock + totalCompras - totalVentas;
                resultado.totalDiferencia = totalCompras - totalVentas;
                
                return resultado;
            });

            return {
                ...data,
                productos: productosConBalance
            };

        } catch (error) {
            console.error('Error en obtenerBalanceProductos:', error);
            throw error;
        }
    }
}
