import React, { useRef } from "react";
import moment from "moment";
import ReactTable from 'react-table';
import 'react-table/react-table.css';
import matchSorter from 'match-sorter';
import ReactExport from "react-data-export";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

const TablaReporteMovimientos = ({ reporteData }) => {
    const tableRef = useRef();
    
    if (!reporteData) {
        return (
            <div className="alert alert-warning mt-3 shadow-sm border-0">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                No hay datos disponibles para el reporte
            </div>
        );
    }

    const { infoTurno, resumenPagos, totalesGenerales, detalleVentas } = reporteData;

    const primaryColor = 'rgb(53, 96, 90)';
    const secondaryColor = 'rgb(1, 165, 156)';
    const lightColor = 'rgba(53, 96, 90, 0.08)';

    const detalleVentasFormatted = detalleVentas.map((venta, index) => ({
        ...venta,
        id: index,
        FechaFormateada: moment(venta.FechaEmision).format('DD/MM/YYYY hh:mm'),
        TotalComprobante: parseFloat(venta.Total || 0).toFixed(2),
    }));

    // Función para obtener datos filtrados de la tabla
    const getFilteredData = () => {
        if (!tableRef.current) {
            return detalleVentasFormatted;
        }
        
        // Acceder a los métodos internos de ReactTable para obtener datos filtrados
        const tableInstance = tableRef.current;
        const resolvedState = tableInstance.getResolvedState();
        
        // Obtener datos filtrados si existen, sino usar todos los datos
        if (resolvedState.filtered && resolvedState.filtered.length > 0) {
            // Aplicar filtros manualmente ya que ReactTable no expone directamente los datos filtrados
            return tableInstance.getData();
        }
        
        return detalleVentasFormatted;
    };

    // Función para preparar datos para exportación
    const prepareExportData = () => {
        const filteredData = getFilteredData();
        
        // Convertir datos al formato adecuado para Excel
        return filteredData.map((row, index) => {
            // Procesar medios de pago y montos
            const tiposPago = row.TiposPago ? row.TiposPago.split(' | ') : [];
            const montosPago = row.MontosPago ? row.MontosPago.split(' | ') : [];
            
            // Si hay múltiples medios de pago, combinarlos en una cadena legible
            let mediosPagoTexto = '';
            let montosTexto = '';
            
            if (tiposPago.length === montosPago.length) {
                mediosPagoTexto = tiposPago.join(' | ');
                montosTexto = montosPago.map(monto => `S/ ${parseFloat(monto).toFixed(2)}`).join(' | ');
            } else {
                // Si no coinciden, usar los valores originales
                mediosPagoTexto = row.TiposPago || '';
                montosTexto = row.MontosPago ? `S/ ${parseFloat(row.MontosPago).toFixed(2)}` : '';
            }
            
            return {
                "N°": index + 1,
                "RUC": row.ruc || "",
                "CLIENTE": row.Cliente || "",
                "FECHA MOVIMIENTO": row.FechaFormateada || "",
                "SERIE": row.Serie || "",
                "NUMERO COMPROBANTE": row.NumeroComprobante || "",
                "MEDIO DE PAGO": mediosPagoTexto,
                "MONTO": montosTexto,
                "TOTAL COMPROBANTE": row.TotalComprobante || "0.00"
            };
        });
    };

    // Datos para exportación
    const dataExport = [
        {
            columns: [
                { title: "N°", width: { wpx: 50 } },
                { title: "RUC", width: { wpx: 100 } },
                { title: "CLIENTE", width: { wpx: 200 } },
                { title: "FECHA MOVIMIENTO", width: { wpx: 120 } },
                { title: "SERIE", width: { wpx: 60 } },
                { title: "NÚMERO COMPROBANTE", width: { wpx: 120 } },
                { title: "MEDIO DE PAGO", width: { wpx: 150 } },
                { title: "MONTO(S)", width: { wpx: 150 } },
                { title: "TOTAL COMPROBANTE", width: { wpx: 120 } }
            ],
            data: prepareExportData().map(item => [
                item["N°"],
                item["RUC"],
                item["CLIENTE"],
                item["FECHA MOVIMIENTO"],
                item["SERIE"],
                item["NUMERO COMPROBANTE"],
                item["MEDIO DE PAGO"],
                item["MONTO"],
                `S/ ${item["TOTAL COMPROBANTE"]}`
            ])
        }
    ];

    // Configurar columnas para la tabla ReactTable
    const columnsDetalleVentas = [
        {
            Header: "RUC",
            accessor: "ruc",
            width: 130,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["ruc"] }),
            filterAll: true
        },
        {
            Header: "Cliente",
            accessor: "Cliente",
            width: 250,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["Cliente"] }),
            filterAll: true
        },
        {
            Header: "Fecha Movimiento",
            accessor: "FechaFormateada",
            width: 150,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["FechaFormateada"] }),
            filterAll: true
        },
        {
            Header: "Serie",
            accessor: "Serie",
            width: 80,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["Serie"] }),
            filterAll: true
        },
        {
            Header: "Numero Comprobante",
            accessor: "NumeroComprobante",
            width: 100,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["NumeroComprobante"] }),
            filterAll: true
        },
        {
            Header: "Medio Pago",
            accessor: "TiposPago",
            width: 200,
            filterable: true,
            style: { textAlign: 'center' },
            filterAll: true,
            filterMethod: (filter, rows) => {
                return rows.filter(row => {
                    const tipos = row._original.TiposPago.split(' | ');
                    return tipos.some(tipo => 
                        tipo.toLowerCase().includes(filter.value.toLowerCase())
                    );
                });
            }
        },
        {
            Header: "Montos",
            accessor: "MontosPago",
            width: 140,
            filterable: true,
            style: { textAlign: 'center' },
            filterAll: true,
            filterMethod: (filter, rows) => {
                return rows.filter(row => {
                    const montos = row._original.MontosPago.split(' | ');
                    return montos.some(monto => 
                        parseFloat(monto).toFixed(2).includes(filter.value)
                    );
                });
            },
            Cell: ({ value }) => (
                <div className="text-center">
                    {value.split(' | ').map((monto, idx) => (
                        <div key={idx} >
                            S/ {parseFloat(monto).toFixed(2)}
                        </div>
                    ))}
                </div>
            )
        },
        {
            Header: "Total",
            accessor: "TotalComprobante",
            width: 120,
            style: { textAlign: 'center' },
            filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["TotalComprobante"] }),
            filterAll: true,
            Cell: ({ value }) => (
                <div >{value}</div>
            )
        }
    ];

    return (
        <div className="mt-4 animated fadeIn">
            {/* 1. TARJETAS DE RESUMEN */}
            <div className="row mb-4">
                <div className="col-md-3 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-cash-register mr-2"></i>
                                Monto Inicial
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="h4 mb-0 font-weight-bold" style={{ color: primaryColor }}>
                                S/ {parseFloat(totalesGenerales?.MontoInicial).toFixed(2)}
                            </div>
                            <small className="text-muted">Monto de apertura</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-chart-line mr-2"></i>
                                Total Ventas
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="h4 mb-0 font-weight-bold" style={{ color: primaryColor }}>
                                S/ {parseFloat(totalesGenerales?.MontoTotalVentas).toFixed(2)}
                            </div>
                            <small className="text-muted">Suma total de ventas</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-money-bill-wave mr-2"></i>
                                Efectivo en Caja
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="h4 mb-0 font-weight-bold" style={{ color: primaryColor }}>
                                S/ {parseFloat(totalesGenerales?.MontoFinalEfectivo).toFixed(2)}
                            </div>
                            <small className="text-muted">Efectivo total disponible</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-file-invoice mr-2"></i>
                                Comprobantes
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="h4 mb-0 font-weight-bold" style={{ color: primaryColor }}>
                                {totalesGenerales?.TotalVentas}
                            </div>
                            <small className="text-muted">Total de operaciones</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. SECCION: INFO Y DISTRIBUCION EN CARDS */}
            <div className="row mb-4">
                <div className="col-lg-6 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-user-circle mr-2"></i>
                                Información del Responsable
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-6 mb-3">
                                    <small className="d-block text-muted mb-1">Usuario:</small>
                                    <div className="p-2 rounded" style={{ backgroundColor: lightColor }}>
                                        <strong style={{ color: primaryColor }}>
                                            <i className="fas fa-user mr-2" style={{ color: secondaryColor }}></i>
                                            {infoTurno[0]?.NombreUsuario}
                                        </strong>
                                    </div>
                                </div>
                                <div className="col-6 mb-3">
                                    <small className="d-block text-muted mb-1">Caja:</small>
                                    <div className="p-2 rounded" style={{ backgroundColor: lightColor }}>
                                        <strong style={{ color: primaryColor }}>
                                            <i className="fas fa-cash-register mr-2" style={{ color: secondaryColor }}></i>
                                            {infoTurno[0]?.NombreCaja}
                                        </strong>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <small className="d-block text-muted mb-2">Periodo:</small>
                                    <div className="p-3 rounded" style={{ 
                                        backgroundColor: lightColor,
                                        border: `1px dashed ${secondaryColor}40`
                                    }}>
                                        <div className="d-flex align-items-center">
                                            <i className="far fa-calendar-alt mr-3" style={{ 
                                                color: secondaryColor,
                                                fontSize: '1.5rem'
                                            }}></i>
                                            <div>
                                                <div className="small font-weight-bold" style={{ color: primaryColor }}>
                                                    Inicio: {moment(infoTurno[0]?.FechaInicio).format('DD/MM/YYYY HH:mm')}
                                                </div>
                                                <div className="small font-weight-bold" style={{ color: primaryColor }}>
                                                    {infoTurno[0]?.FechaFin ? 
                                                        `Fin: ${moment(infoTurno[0]?.FechaFin).format('DD/MM/YYYY HH:mm')}` : 
                                                        <span style={{ color: secondaryColor }}>EN CURSO</span>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card de Resumen de Pagos */}
                <div className="col-lg-6 mb-3">
                    <div className="card h-100 border-0 shadow-sm" style={{ 
                        borderTop: `4px solid ${secondaryColor}`,
                        backgroundColor: 'white'
                    }}>
                        <div className="card-header text-white" style={{backgroundColor: primaryColor}}>
                            <h6 className="mb-0">
                                <i className="fas fa-chart-pie mr-2"></i>
                                Distribución de Pagos
                            </h6>
                        </div>
                        <div className="card-body">
                            <div className="">
                                {resumenPagos.map((pago, index) => (
                                    <div key={index} className="mb-2">
                                        <div className="d-flex justify-content-between align-items-center mb-1" style={{ backgroundColor: lightColor }}>
                                            <div className="d-flex align-items-center">
                                                <span className="font-weight-bold " style={{ color: primaryColor, width:'100px' }}>
                                                    {pago.MedioPago}
                                                </span>
                                            </div>
                                            <span className="font-weight-bold" style={{ color: secondaryColor, textAlign: 'right' }}>
                                                S/ {parseFloat(pago.TotalMonto).toFixed(2)}
                                            </span>
                                            <span style={{textAlign: 'right' }}>{pago.CantidadVentas} comprobantes</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4 mb-4 seccion-btn-pdf-excel" style={{ textAlign: 'right' }}>
                <ExcelFile
                    element={
                        <button
                            className="btn-excel-mfp ml-2"
                            title="Descarga reporte de Ventas en EXCEL"
                        >
                            <i className="fas fa-file-excel mr-2"></i>
                            Excel
                        </button>
                    }
                    filename={`ReporteVentas_${moment().format('YYYY-MM-DD_HHmmss')}`}
                >
                    <ExcelSheet
                        dataSet={dataExport}
                        name="Ventas"
                    />
                </ExcelFile>
            </div>
            
            <div className="row">
                <div className="col-12">
                    <div className="shadow-sm mb-4 border-0">
                        <div className="card-body p-0">
                            <ReactTable
                                ref={tableRef}
                                data={detalleVentasFormatted}
                                columns={columnsDetalleVentas}
                                filterable={true}
                                defaultPageSize={10}
                                className="-striped -highlight"
                                previousText='Anterior'
                                nextText='Siguiente'
                                pageText='Página'
                                ofText='de'
                                rowsText='filas'
                                noDataText='No se encontraron comprobantes'
                                // Configuración adicional para manejo de filtros
                                defaultFilterMethod={(filter, row) => {
                                    const id = filter.pivotId || filter.id;
                                    if (row[id] !== null) {
                                        return String(row[id])
                                            .toLowerCase()
                                            .includes(filter.value.toLowerCase());
                                    }
                                    return true;
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TablaReporteMovimientos;