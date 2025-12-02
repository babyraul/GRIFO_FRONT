import React from "react";
import "../../pages/styles/Productos.css";
import "jspdf-autotable";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import ReactExport from "react-data-export";
import moment from "moment";
import { ticketProductoPDF } from "../Caja/printDataCaja";
import { BotonExcel } from "../Plantillas/Botones";
import ProductoService from "../../services/ProductoService";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ControlCProductosSucursalesUI extends React.Component {

    constructor(props) {
        super(props);
        const today = new Date();
        
        this.state = {
            isLoading: false,
            dataProds: [],
            sucursales: [],
            fechaInicio: moment(new Date()).format("YYYY-MM-DD"),
            fechaFin: moment(new Date()).format("YYYY-MM-DD"),
            canChangeDateForRecords: false,
        }
        this.prodService = new ProductoService();
        this.printProduct = this.printProduct.bind(this);
        this.onChangeFechaInicioHandler = this.onChangeFechaInicioHandler.bind(this);
        this.onChangeFechaFinHandler = this.onChangeFechaFinHandler.bind(this);
        this.handleFilterChange = this.handleFilterChange.bind(this);
    }

    componentDidMount() {
        this.fetchSucursales();
        // Enviar fechas iniciales al padre
        setTimeout(() => {
            this.handleFilterChange();
        }, 100);
    }

    async fetchSucursales() {
        const sucursalesReq = await fetch('/api/configFactElectronica/SucursalEmpresa');

        if (!sucursalesReq.ok) {
            return [];
        }

        const sucursales = await sucursalesReq.json();
        this.setState({ sucursales });
    }

    onChangeFechaInicioHandler(e) {
        this.setState({ fechaInicio: e.target.value }, () => {
            this.handleFilterChange();
        });
    }

    onChangeFechaFinHandler(e) {
        this.setState({ fechaFin: e.target.value }, () => {
            this.handleFilterChange();
        });
    }

    handleFilterChange() {
        const { fechaInicio, fechaFin } = this.state;
        // Pasar filtros al padre
        if (this.props.onFilterChange) {
            this.props.onFilterChange({ fechaInicio, fechaFin });
        }
    }

    async printProduct(product) {
        await ticketProductoPDF(product);
        return;
    }

    getDataExportExcel(dataSet) {
        const { sucursales } = this.state;
        
        // Crear columnas para el Excel
        const columns = [
            {
                title: `Código`,
                width: { wpx: 150 }
            },
            {
                title: `Cod. de barras`,
                width: { wpx: 150 }
            },
            {
                title: `Nombre`,
                width: { wpx: 250 }
            }
        ];

        // Agregar columnas de stock y ventas por sucursal
        sucursales.forEach((s) => {
            columns.push({
                title: `${s.Nombre} - Stock`,
                width: { wpx: 120 }
            });
            columns.push({
                title: `${s.Nombre} - Ventas (Cant.)`,
                width: { wpx: 120 }
            });
            columns.push({
                title: `${s.Nombre} - Ventas (Total)`,
                width: { wpx: 120 }
            });
        });

        // Agregar totales
        columns.push({
            title: `Total Cantidad Vendida`,
            width: { wpx: 150 }
        });
        columns.push({
            title: `Total Monto Vendido`,
            width: { wpx: 150 }
        });

        return [
            {
                columns: columns,
                data: dataSet.map(row => {
                    const rowData = [
                        {
                            value: row.codigo || "",
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                            }
                        },
                        {
                            value: row.CodigoBarra || "",
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                            }
                        },
                        {
                            value: row.nombre || "",
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                            }
                        }
                    ];

                    // Agregar datos de stock y ventas por sucursal
                    sucursales.forEach((s) => {
                        // Stock actual
                        rowData.push({
                            value: row[`Sucursal${s.IdSucursal}`] || 0,
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "E8F5E9" } }
                            }
                        });
                        
                        // Ventas - Cantidad
                        rowData.push({
                            value: row[`Sucursal${s.IdSucursal}_Cantidad`] || 
                                   row[`Sucursal${s.IdSucursal}_cantidadVendida`] || 0,
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "FFF3E0" } }
                            }
                        });
                        
                        // Ventas - Total
                        rowData.push({
                            value: row[`Sucursal${s.IdSucursal}_Total`] || 
                                   row[`Sucursal${s.IdSucursal}_totalVendido`] || 0,
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "E3F2FD" } }
                            }
                        });
                    });

                    // Totales
                    rowData.push({
                        value: row.totalCantidad || 
                               row.totalCantidadVendida || 0,
                        style: {
                            fill: { patternType: "solid", fgColor: { rgb: "FFEBEE" } },
                            font: { bold: true }
                        }
                    });
                    
                    rowData.push({
                        value: row.totalMonto || 
                               row.totalVendido || 0,
                        style: {
                            fill: { patternType: "solid", fgColor: { rgb: "FFEBEE" } },
                            font: { bold: true }
                        }
                    });

                    return rowData;
                })
            }
        ];
    }

    render() {
        const { tableInfo, data } = this.props;
        const { sucursales, fechaInicio, fechaFin } = this.state;
        const dataExport = this.getDataExportExcel(data);

        const styleCalendar = {
            border: "0.5px solid #acacac",
            borderRadius: "25px",
            outline: "none",
            flexBasis: "50%",
            alignSelf: "center"
        };

        // Construir las columnas para la tabla
        const tableColumns = [
            {
                columns: [
                    {
                        Header: "Código",
                        id: "codigo",
                        width: 90,
                        accessor: d => d.codigo,
                        filterMethod: (filter, rows) =>
                            matchSorter(rows, filter.value, { keys: ["codigo"] }),
                        filterAll: true
                    },
                    {
                        Header: "CodigoBarra",
                        id: "CodigoBarra",
                        width: 110,
                        accessor: d => d.CodigoBarra,
                        filterMethod: (filter, rows) =>
                            matchSorter(rows, filter.value, { keys: ["CodigoBarra"] }),
                        filterAll: true
                    },
                    {
                        Header: "Nombre",
                        id: "nombre",
                        width: 350,
                        accessor: d => d.nombre,
                        filterMethod: (filter, rows) =>
                            matchSorter(rows, filter.value, { keys: ["nombre"] }),
                        filterAll: true
                    }
                ]
            }
        ];

        // Agregar columnas de stock y ventas por sucursal
        sucursales.forEach((s) => {
            tableColumns[0].columns.push(
                {
                    Header: `Stock - ${s.Nombre}`,
                    id: `stock_${s.IdSucursal}`,
                    width: 120,
                    accessor: d => d[`Sucursal${s.IdSucursal}`] || 0,
                    Cell: props => <span className="text-primary">{props.value}</span>,
                    filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}`] }),
                    filterAll: true
                },
                {
                    Header: `Ventas - ${s.Nombre}`,
                    id: `ventas_cantidad_${s.IdSucursal}`,
                    width: 120,
                    accessor: d => d[`Sucursal${s.IdSucursal}_Cantidad`] || 
                                   d[`Sucursal${s.IdSucursal}_cantidadVendida`] || 0,
                    Cell: props => <span className="text-success">{props.value}</span>,
                    filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}_Cantidad`, `Sucursal${s.IdSucursal}_cantidadVendida`] }),
                    filterAll: true
                }
            );
        });

        // Agregar columnas de totales
        // tableColumns[0].columns.push(
        //     {
        //         Header: "Total Cantidad Vendida",
        //         id: "total_cantidad",
        //         width: 150,
        //         accessor: d => d.totalCantidad || d.totalCantidadVendida || 0,
        //         Cell: props => <span className="text-danger font-weight-bold">{props.value}</span>,
        //         filterMethod: (filter, rows) =>
        //             matchSorter(rows, filter.value, { keys: ["totalCantidad", "totalCantidadVendida"] }),
        //         filterAll: true
        //     },
        //     {
        //         Header: "Total Monto Vendido",
        //         id: "total_monto",
        //         width: 150,
        //         accessor: d => d.totalMonto || d.totalVendido || 0,
        //         Cell: props => <span className="text-danger font-weight-bold">${parseFloat(props.value).toFixed(2)}</span>,
        //         filterMethod: (filter, rows) =>
        //             matchSorter(rows, filter.value, { keys: ["totalMonto", "totalVendido"] }),
        //         filterAll: true
        //     }
        // );

        return (
            <section className="ventas-fpay-section-vh pt-5">
                <div className="container">
                    <div className="pt-5">
                        <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2">
                            <span className="align-self-center letra-fecha-fpay">Desde: </span>
                            <input
                                type="date"
                                onChange={this.onChangeFechaInicioHandler}
                                value={fechaInicio}
                                className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
                                style={styleCalendar}
                            />
                            <span className="align-self-center letra-fecha-fpay">Hasta: </span>
                            <input
                                type="date"
                                onChange={this.onChangeFechaFinHandler}
                                value={fechaFin}
                                className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
                                style={styleCalendar}
                            />
                        </div>
                    </div>
                    <div className="ProcesarBoton mt-1 mb-3">
                        <div className="ProcesarBotones">
                            {data.length ? (
                                <ExcelFile
                                    element={
                                        <BotonExcel 
                                            type="button" 
                                            title={`Guardar Excel (${fechaInicio} al ${fechaFin})`}
                                        />
                                    }
                                    filename={`ReporteProductosVentas_${fechaInicio}_${fechaFin}`}
                                >
                                    <ExcelSheet
                                        dataSet={dataExport}
                                        name="Productos y Ventas"
                                    />
                                </ExcelFile>
                            ) : null}
                        </div>
                    </div>
                    {data.length > 0 && (
                        <div className="alert alert-info mb-3">
                            <strong>Período:</strong> {fechaInicio} al {fechaFin}
                            <br />
                            <strong>Sucursales:</strong> {sucursales.length} sucursales
                            <br />
                            <strong>Productos:</strong> {data.length} productos
                        </div>
                    )}
                    <ReactTable
                        id="table-productos-ventas-to-xls"
                        data={data}
                        pages={tableInfo.pages}
                        loading={tableInfo.isLoading}
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value
                        }
                        manual={true}
                        filterable={true}
                        sortable={true}
                        onFetchData={(state, instance) => this.props.onFilterProds(state, instance)}
                        columns={tableColumns}
                        defaultPageSize={10}
                        className="-striped -highlight"
                        previousText="Anterior"
                        nextText="Siguiente"
                        noDataText="No se encontraron registros para el período seleccionado"
                        loadingText="Cargando productos y ventas..."
                        ofText="de"
                        rowsText="filas"
                        pageText="Página"
                        pageSizeOptions={[10, 20, 25, 50, 100]}
                    />
                </div>
            </section>
        );
    }
}

export default ControlCProductosSucursalesUI;