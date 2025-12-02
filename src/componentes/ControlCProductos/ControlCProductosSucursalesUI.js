import React from "react";
import "../../pages/styles/Productos.css";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import ReactExport from "react-data-export";
import moment from "moment";
import { BotonExcel } from "../Plantillas/Botones";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ControlCProductosSucursalesUI extends React.Component {

    constructor(props) {
        super(props);
        
        this.state = {
            fechaInicio: moment(new Date()).format("YYYY-MM-DD"),
            fechaFin: moment(new Date()).format("YYYY-MM-DD"),
        };
        
        this.onChangeFechaInicioHandler = this.onChangeFechaInicioHandler.bind(this);
        this.onChangeFechaFinHandler = this.onChangeFechaFinHandler.bind(this);
        this.handleFilterChange = this.handleFilterChange.bind(this);
    }

    componentDidMount() {
        this.handleFilterChange();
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
        if (this.props.onFilterChange) {
            this.props.onFilterChange({ fechaInicio, fechaFin });
        }
    }

    getDataExportExcel(dataSet, sucursales) {
        if (!dataSet || dataSet.length === 0 || !sucursales) return [];
        
        const columns = [
            { title: `Código`, width: { wpx: 100 } },
            { title: `Cod. Barras`, width: { wpx: 120 } },
            { title: `Nombre`, width: { wpx: 200 } }
        ];

        sucursales.forEach((s) => {
            columns.push({ title: `${s.Nombre} - Stock`, width: { wpx: 100 } });
            columns.push({ title: `${s.Nombre} - Ventas`, width: { wpx: 100 } });
            columns.push({ title: `${s.Nombre} - Compras`, width: { wpx: 100 } });
            columns.push({ title: `${s.Nombre} - Balance`, width: { wpx: 100 } });
        });

        columns.push({ title: `Total Stock`, width: { wpx: 100 } });
        columns.push({ title: `Total Ventas`, width: { wpx: 100 } });
        columns.push({ title: `Total Compras`, width: { wpx: 100 } });
        columns.push({ title: `Balance Total`, width: { wpx: 100 } });

        const data = dataSet.map(row => {
            const rowData = [
                { value: row.codigo || "", style: { fill: { patternType: "solid", fgColor: { rgb: "FFFFFF" } } } },
                { value: row.CodigoBarra || "", style: { fill: { patternType: "solid", fgColor: { rgb: "FFFFFF" } } } },
                { value: row.nombre || "", style: { fill: { patternType: "solid", fgColor: { rgb: "FFFFFF" } } } }
            ];

            sucursales.forEach((s) => {
                const stock = row[`Sucursal${s.IdSucursal}`] || 0;
                const ventas = row[`Sucursal${s.IdSucursal}_Cantidad`] || 0;
                const compras = row[`Sucursal${s.IdSucursal}_CompraCantidad`] || 0;
                const balance = row[`Sucursal${s.IdSucursal}_Balance`] || stock + compras - ventas;
                
                rowData.push({ value: stock, style: { fill: { patternType: "solid", fgColor: { rgb: "E8F5E9" } } } });
                rowData.push({ value: ventas, style: { fill: { patternType: "solid", fgColor: { rgb: "FFEBEE" } } } });
                rowData.push({ value: compras, style: { fill: { patternType: "solid", fgColor: { rgb: "E3F2FD" } } } });
                rowData.push({ 
                    value: balance, 
                    style: { 
                        fill: { patternType: "solid", fgColor: { rgb: balance >= 0 ? "F3E5F5" : "FFCDD2" } },
                        font: { bold: true }
                    } 
                });
            });

            const totalStock = sucursales.reduce((sum, s) => sum + (row[`Sucursal${s.IdSucursal}`] || 0), 0);
            const totalVentas = row.totalCantidad || 0;
            const totalCompras = row.totalCompraCantidad || 0;
            const totalBalance = totalStock + totalCompras - totalVentas;
            
            rowData.push({ value: totalStock, style: { fill: { patternType: "solid", fgColor: { rgb: "C8E6C9" } }, font: { bold: true } } });
            rowData.push({ value: totalVentas, style: { fill: { patternType: "solid", fgColor: { rgb: "FFCDD2" } }, font: { bold: true } } });
            rowData.push({ value: totalCompras, style: { fill: { patternType: "solid", fgColor: { rgb: "BBDEFB" } }, font: { bold: true } } });
            rowData.push({ 
                value: totalBalance, 
                style: { 
                    fill: { patternType: "solid", fgColor: { rgb: totalBalance >= 0 ? "E1BEE7" : "EF9A9A" } },
                    font: { bold: true, color: { rgb: totalBalance >= 0 ? "1B5E20" : "B71C1C" } }
                } 
            });

            return rowData;
        });

        return [{ columns, data }];
    }

    generarNombreArchivo() {
        const { fechaInicio, fechaFin } = this.state;
        const fecha = moment().format('YYYYMMDD_HHmm');
        if (fechaInicio && fechaFin) {
            return `Reporte_Productos_${fechaInicio}_al_${fechaFin}_${fecha}`;
        }
        return `Reporte_Productos_${fecha}`;
    }

    render() {
        const { tableInfo, data, sucursales = [], periodo, isLoading } = this.props;
        const { fechaInicio, fechaFin } = this.state;
        const dataExport = this.getDataExportExcel(data, sucursales);
        const tieneFechas = fechaInicio && fechaFin;

        const styleCalendar = {
            border: "0.5px solid #acacac",
            borderRadius: "25px",
            outline: "none",
            flexBasis: "50%",
            alignSelf: "center"
        };

        const columnasBase = [
            {
                Header: "Código",
                id: "codigo",
                width: 100,
                accessor: d => d.codigo,
                filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["codigo"] }),
                filterAll: true
            },
            {
                Header: "Cod. Barras",
                id: "CodigoBarra",
                width: 120,
                accessor: d => d.CodigoBarra || "",
                filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["CodigoBarra"] }),
                filterAll: true
            },
            {
                Header: "Nombre",
                id: "nombre",
                width: 250,
                accessor: d => d.nombre,
                filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["nombre"] }),
                filterAll: true
            }
        ];

        const columnasSucursales = [];
        if (sucursales && sucursales.length > 0) {
            sucursales.forEach((s) => {
                columnasSucursales.push(
                    {
                        Header: `Stock - ${s.Nombre}`,
                        id: `stock_${s.IdSucursal}`,
                        width: 100,
                        accessor: d => d[`Sucursal${s.IdSucursal}`] || 0,
                        Cell: props => <span className="text-primary font-weight-bold">{props.value}</span>,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}`] }),
                        filterAll: true
                    },
                    {
                        Header: `Ventas - ${s.Nombre}`,
                        id: `ventas_${s.IdSucursal}`,
                        width: 100,
                        accessor: d => d[`Sucursal${s.IdSucursal}_Cantidad`] || 0,
                        Cell: props => <span className="text-success">{props.value}</span>,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}_Cantidad`] }),
                        filterAll: true
                    },
                    {
                        Header: `Compras - ${s.Nombre}`,
                        id: `compras_${s.IdSucursal}`,
                        width: 100,
                        accessor: d => d[`Sucursal${s.IdSucursal}_CompraCantidad`] || 0,
                        Cell: props => <span className="text-info">{props.value}</span>,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}_CompraCantidad`] }),
                        filterAll: true
                    },
                    {
                        Header: `Balance - ${s.Nombre}`,
                        id: `balance_${s.IdSucursal}`,
                        width: 100,
                        accessor: d => {
                            const stock = d[`Sucursal${s.IdSucursal}`] || 0;
                            const ventas = d[`Sucursal${s.IdSucursal}_Cantidad`] || 0;
                            const compras = d[`Sucursal${s.IdSucursal}_CompraCantidad`] || 0;
                            const balanceCalculado = d[`Sucursal${s.IdSucursal}_Balance`] || stock + compras - ventas;
                            return balanceCalculado;
                        },
                        Cell: props => {
                            const value = props.value || 0;
                            const className = value >= 0 ? "text-dark font-weight-bold" : "text-danger font-weight-bold";
                            return <span className={className}>{value}</span>;
                        },
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: [`Sucursal${s.IdSucursal}_Balance`] }),
                        filterAll: true
                    }
                );
            });
        }


        const todasLasColumnas = [...columnasBase, ...columnasSucursales];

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
                            {data.length > 0 && (
                                <ExcelFile
                                    element={
                                        <BotonExcel 
                                            type="button" 
                                            title="Exportar a Excel"
                                            className="ml-2"
                                        />
                                    }
                                    filename={this.generarNombreArchivo()}
                                >
                                    <ExcelSheet
                                        dataSet={dataExport}
                                        name="Reporte Productos"
                                    />
                                </ExcelFile>
                            )}
                        </div>
                    </div>
                    
                    {data.length > 0 && (
                        <div className={`alert mb-3 ${tieneFechas ? 'alert-info' : 'alert-warning'}`}>
                            <div className="row">
                                <div className="col-md-6">
                                    <strong>Período:</strong> {tieneFechas ? `${fechaInicio} al ${fechaFin}` : 'Sin filtro de fecha (solo stock)'}
                                </div>
                                <div className="col-md-3">
                                    <strong>Sucursales:</strong> {sucursales.length}
                                </div>
                                <div className="col-md-3">
                                    <strong>Productos:</strong> {data.length}
                                </div>
                            </div>
                        </div>
                    )}
                    
                    <ReactTable
                        data={data}
                        pages={tableInfo.pages || 1}
                        loading={tableInfo.isLoading || isLoading}
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value
                        }
                        manual={true}
                        filterable={true}
                        sortable={true}
                        onFetchData={this.props.onFilterProds}
                        columns={[{ columns: todasLasColumnas }]}
                        defaultPageSize={10}
                        className="-striped -highlight"
                        previousText="Anterior"
                        nextText="Siguiente"
                        noDataText={tieneFechas 
                            ? "No se encontraron registros para el período seleccionado" 
                            : "No se encontraron productos con stock"
                        }
                        loadingText="Cargando..."
                        ofText="de"
                        rowsText="filas"
                        pageText="Página"
                        pageSizeOptions={[10, 20, 25, 50, 100]}
                        showPagination={data.length > 0}
                        minRows={0}
                    />
                </div>
            </section>
        );
    }
}

export default ControlCProductosSucursalesUI;