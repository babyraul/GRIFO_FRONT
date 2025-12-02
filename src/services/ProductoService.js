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

    async filtrarSucursalesProds(bodyParams) {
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
    
    async obtenerVentasSucursalPeriodo(filtrosVentas) {
        const config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            url: `/api/productos/ventas-sucursal-periodo`,
            body: JSON.stringify(filtrosVentas),
            method: "POST"
        };
        return await cfetch(config);
    }

    async filtrarSucursalesProdsConVentas(bodyParams, filtrosVentas = {}) {
        try {
            // 1. Obtener todas las sucursales
            const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');
            
            if (!sucursalesReq.ok) {
                return {
                    productos: [],
                    pages: 0,
                    sucursales: [],
                    periodoVentas: filtrosVentas
                };
            }

            const sucursales = await sucursalesReq.json();

            // 2. Validar que se hayan proporcionado fechas para ventas
            if (!filtrosVentas.FechaInicio || !filtrosVentas.FechaFin) {
                console.warn('No se proporcionaron fechas para ventas. Mostrando solo stock.');
                // Si no hay fechas, devolver solo stock
                return await this.filtrarSucursalesProds(bodyParams);
            }

            // 3. Ejecutar consultas en paralelo: stock y ventas
            const tasks = sucursales.map(async sucursal => {
                const [stockData, ventasData] = await Promise.all([
                    // Stock actual
                    this.filtrarProds(bodyParams, {idSucursal: sucursal.IdSucursal}),
                    
                    // Ventas del período
                    this.obtenerVentasSucursalPeriodo({
                        IdSucursal: sucursal.IdSucursal,
                        FechaInicio: filtrosVentas.FechaInicio,
                        FechaFin: filtrosVentas.FechaFin
                    })
                ]);

                return {
                    sucursalId: sucursal.IdSucursal,
                    sucursalNombre: sucursal.Nombre,
                    stockData,
                    ventasData
                };
            });

            const resultados = await Promise.all(tasks);

            const productos = {};
            let pages = 0;

            // 4. Procesar resultados
            resultados.forEach((resultado, index) => {
                const { sucursalId, stockData, ventasData } = resultado;

                // Actualizar pages si es necesario
                if (stockData.pages > pages) {
                    pages = stockData.pages;
                }

                // Primero: procesar stock de productos
                if (stockData.productos && Array.isArray(stockData.productos)) {
                    stockData.productos.forEach(p => {
                        // Usar código como clave única
                        const clave = p.codigo || `producto_${p.idProducto}`;
                        
                        if (!(clave in productos)) {
                            productos[clave] = {
                                IdProducto: p.idProducto,
                                codigo: p.codigo,
                                nombre: p.nombre,
                                CodigoBarra: p.CodigoBarra || '',
                                // Inicializar arrays para stock y ventas
                                stockPorSucursal: {},
                                ventasPorSucursal: {},
                                totalPorSucursal: {}
                            };
                        }

                        // Asignar stock para esta sucursal
                        productos[clave].stockPorSucursal[sucursalId] = p.sdcc || 0;
                    });
                }

                // Segundo: procesar ventas
                if (ventasData && Array.isArray(ventasData)) {
                    ventasData.forEach(venta => {
                        // Buscar producto por código o ID
                        const clave = Object.keys(productos).find(
                            key => productos[key].codigo === venta.Codigo || 
                                   productos[key].IdProducto === venta.IdProducto
                        );

                        if (clave) {
                            // Producto ya existe en stock, agregar ventas
                            productos[clave].ventasPorSucursal[sucursalId] = parseFloat(venta.CantidadVendida) || 0;
                            productos[clave].totalPorSucursal[sucursalId] = parseFloat(venta.TotalVendido) || 0;
                        } else {
                            // Producto no está en stock pero sí tiene ventas
                            const nuevaClave = venta.Codigo || `producto_${venta.IdProducto}`;
                            productos[nuevaClave] = {
                                IdProducto: venta.IdProducto,
                                codigo: venta.Codigo,
                                nombre: venta.Producto,
                                CodigoBarra: '',
                                stockPorSucursal: {},
                                ventasPorSucursal: {},
                                totalPorSucursal: {}
                            };
                            
                            productos[nuevaClave].ventasPorSucursal[sucursalId] = parseFloat(venta.CantidadVendida) || 0;
                            productos[nuevaClave].totalPorSucursal[sucursalId] = parseFloat(venta.TotalVendido) || 0;
                        }
                    });
                }
            });

            // 5. Normalizar estructura de datos para mantener compatibilidad
            const productosNormalizados = Object.values(productos).map(producto => {
                const productoNormalizado = {
                    IdProducto: producto.IdProducto,
                    codigo: producto.codigo,
                    nombre: producto.nombre,
                    CodigoBarra: producto.CodigoBarra
                };

                // Agregar columnas para cada sucursal
                sucursales.forEach(sucursal => {
                    // Stock
                    productoNormalizado[`StockSuc${sucursal.IdSucursal}`] = 
                        producto.stockPorSucursal[sucursal.IdSucursal] || 0;
                    
                    // Ventas (cantidad)
                    productoNormalizado[`VentasSuc${sucursal.IdSucursal}`] = 
                        producto.ventasPorSucursal[sucursal.IdSucursal] || 0;
                    
                    // Total vendido (monto)
                    productoNormalizado[`TotalSuc${sucursal.IdSucursal}`] = 
                        producto.totalPorSucursal[sucursal.IdSucursal] || 0;
                    
                    // Ratio ventas/stock (útil para análisis)
                    const stock = producto.stockPorSucursal[sucursal.IdSucursal] || 0;
                    const ventas = producto.ventasPorSucursal[sucursal.IdSucursal] || 0;
                    if (stock > 0) {
                        productoNormalizado[`RatioSuc${sucursal.IdSucursal}`] = 
                            (ventas / stock).toFixed(2);
                    } else if (ventas > 0) {
                        productoNormalizado[`RatioSuc${sucursal.IdSucursal}`] = '∞'; // Infinito si hay ventas pero no stock
                    } else {
                        productoNormalizado[`RatioSuc${sucursal.IdSucursal}`] = 0;
                    }
                });

                return productoNormalizado;
            });

            return {
                productos: productosNormalizados,
                pages,
                sucursales: sucursales.map(s => ({
                    IdSucursal: s.IdSucursal,
                    Nombre: s.Nombre
                })),
                periodoVentas: {
                    FechaInicio: filtrosVentas.FechaInicio,
                    FechaFin: filtrosVentas.FechaFin
                }
            };

        } catch (error) {
            console.error('Error en filtrarSucursalesProdsConVentas:', error);
            
            // En caso de error, devolver solo stock
            try {
                const resultadoStock = await this.filtrarSucursalesProds(bodyParams);
                return {
                    ...resultadoStock,
                    periodoVentas: filtrosVentas,
                    error: 'Error al cargar ventas: ' + error.message
                };
            } catch (stockError) {
                return {
                    productos: [],
                    pages: 0,
                    sucursales: [],
                    periodoVentas: filtrosVentas,
                    error: 'Error al cargar datos: ' + error.message
                };
            }
        }
    }

}