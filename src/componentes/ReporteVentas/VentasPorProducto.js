import React from "react";
import PageLoading from "../PageLoading.js";
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import "react-moment";
import moment from "moment";
import '../styles/VentasPorProducto.css';
import ReactExport from "react-data-export";
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

import {BotonLetras, BotonExcel, BotonPDF, BotonCancelar} from "../Plantillas/Botones.js";
import {notificationKardexProductoNull, notificationKardexFechas} from "../Kardex/KardexNotify.js";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class VentasPorProducto extends React.Component {
    constructor() {
        super()
        this.state = {
            dataProductos: [],
            nombreProducto: "",
            isLoading: false,
            error: null,
            IdProducto: null,
            FechaInicio: "",
            FechaFin: "",
            dataVentas: {
                items: []
            },
            StockConComprobante: true,
            displayButton: "none",
            idSucursal: 0,
            sucursales: []
        }
        this.FechaChange = this.FechaChange.bind(this)
        this.handleProductoChange = this.handleProductoChange.bind(this)
        this.handleSavePDF = this.handleSavePDF.bind(this)
        this.onIdSucursalChange = this.onIdSucursalChange.bind(this);
    }

    componentDidMount() {
        this.fetchSucursales()
    }

    async fetchSucursales() {
        this.setState({isLoading: true});
        fetch('/api/sucursales/SucursalEmpresa')
            .then(res => res.json())
            .then(data => this.setState({sucursales: data, isLoading: false}))
            .then(() => {
                if(this.state.sucursales.length)
                    this.getProductos(`?idSucursal=${this.state.sucursales[0].IdSucursal}`)
            })
    }

    async getProductos(queryParams) {
        await fetch(`/api/productos${queryParams ? queryParams : ""}`)
            .then(response => response.json())
            .then(data => this.setState({dataProductos: data.productos, isLoading: false}))
            .catch(error => this.setState({error, isLoading: false}));
    }

    onIdSucursalChange(e) {
        const queryParams = `?idSucursal=${e.target.value}`
        this.setState({
            isLoading: true,
            idSucursal: e.target.value
        })
        this.getProductos(queryParams);
    }

    ListaProductos(productos) {
        return productos.map(producto => {
            return {name: producto.nombre, value: producto.id};
        });
    }

    handleProductoChange(e) {
        this.setState({
            IdProducto: e.value,
            nombreProducto: e.name
        });
    }

    FechaChange(e) {
        const {name, value} = e.target;
        //console.log(name,value)
        this.setState({
            [name]: value
        });
    }

    onChangeCheckBox = e => {
        const {name, checked} = e.target;

        this.setState({
            [name]: checked
        })

    };

    async GetVentas() {
        if (this.state.IdProducto == null) {
            notificationKardexProductoNull()
        } else {
            if (this.state.FechaInicio > this.state.FechaFin) {
                notificationKardexFechas()
            } else {
                try {
                    this.setState({isLoading: true, error: null});
                    const response = await fetch(
                        `/api/ventas/getVentasPorProductos/IdProducto=${this.state.IdProducto}&FechaInicio=${this.state.FechaInicio}&FechaFin=${this.state.FechaFin}&StockConComprobante=${this.state.StockConComprobante}`
                    )
                    const items = await response.json();
                    //console.log(items)
                    this.setState({
                        isLoading: false,
                        dataVentas: items,
                        displayButton: "inline"
                    })
                } catch (error) {
                    this.setState({
                        isLoading: false,
                        error: error,
                    });
                    console.log(error)
                }
            }
        }
    }

    async handleSavePDF() {
        let doc = new jsPDF({
            orientation: "landscape"
        });

        let items = [...this.state.dataVentas.items]

        doc.setFontSize(14);
        doc.text(`REPORTE DE VENTAS ${this.state.StockConComprobante == true ? "SUNAT" : ""} DE:`, 10, 10);
        doc.text(`${this.state.nombreProducto}`, 10, 15);
        doc.text(`DEL ${this.state.FechaInicio} AL ${this.state.FechaFin}`, 10, 20)
        doc.autoTable({
            body: items,
            columns: [
                {header: 'FECHA EMISIÓN', dataKey: 'FechaEmision'},
                {header: 'CLIENTE', dataKey: 'RazonSocial'},
                {header: 'NUM DOC', dataKey: 'NroTipoDocumento'},
                {header: 'DOCUMENTO', dataKey: 'TipoDocumento'},
                {header: 'SERIE', dataKey: 'Serie'},
                {header: 'NUM. COMPROBANTE', dataKey: 'NumeroComprobante'},
                {header: 'CANTIDAD', dataKey: 'Cantidad'},
                {header: 'PRECIO', dataKey: `Precio`},
                {header: 'TOTAL', dataKey: `Total`},
                {header: 'PRECIO COSTO', dataKey: `PrecioCostoConIgv`},
                {header: 'UTILIDAD', dataKey: `totalUtilidad`}
            ],
            styles: {
                fontSize: 11,
            },
            startY: 25
        })
        doc.save(`${this.state.nombreProducto} ${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - ${moment(this.state.FechaFin).format("DD/MM/YYYY")}.pdf`);

    }

    getDataExportExcel(dataSet) {
        return [
            {
                columns: [
                    {
                        title: `VENTAS DE ${this.state.nombreProducto} -`,
                        width: {wpx: 80}
                    }
                ],
                data: []
            },
            {
                columns: [
                    {
                        title: `DEL ${moment(this.state.FechaInicio).format("DD/MM/YYYY")} AL ${moment(this.state.FechaFin).format("DD/MM/YYYY")}`
                    }
                ],
                data: []
            },
            {
                columns: [
                    {
                        title: `FECHA EMISIÓN`,
                        width: {wpx: 100}
                    },
                    {
                        title: `CLIENTE`,
                        width: {wpx: 300}
                    },
                    {
                        title: `NUM DOC`,
                        width: {wpx: 150}
                    },
                    {
                        title: `DOCUMENTO `,
                        width: {wpx: 80}
                    },
                    {
                        title: `SERIE`,
                        width: {wpx: 80}
                    },
                    {
                        title: `NUM. COMPROBANTE `,
                        width: {wpx: 100}
                    },
                    {
                        title: `CANTIDAD  `,
                        width: {wpx: 55}
                    },
                    {
                        title: `PRECIO`,
                        width: {wpx: 100}
                    },
                    {
                        title: `TOTAL`,
                        width: {wpx: 100}
                    },
                    {
                        title: `PRECIO COSTO`,
                        width: {wpx: 100}
                    },
                    {
                        title: `UTILIDAD`,
                        width: {wpx: 100}
                    }
                ],
                data: dataSet.map(row => {
                    return [
                        {
                            value: moment(row.FechaEmision).format("DD/MM/YYYY"),
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.RazonSocial,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.NroTipoDocumento,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.TipoDocumento,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Serie,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.NumeroComprobante,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Cantidad,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Precio,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Total,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.PrecioCostoConIgv,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.totalUtilidad,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        }
                    ];
                })
            }
        ]
    }

    getSumatoriaDeItemsPorAttr(data, attr) {
        let sum = 0;
        data.forEach(i => sum += Number(i[attr]))
        return sum.toFixed(6);
    }

    render() {
        const prod = this.state.dataProductos.filter(d => d.IdProducto = this.state.IdProducto)[0];
        let data = [...this.state.dataVentas.items]
        data.forEach(i => {
            i['PrecioCostoConIgv'] = prod.PrecioCostoConIgv.toFixed(6)
            i['totalUtilidad'] = (i.Total - (i.PrecioCostoConIgv * i.Cantidad)).toFixed(6)
        });

        const dataExport = this.getDataExportExcel(data)
        if (this.state.dataProductos.length == 0 || this.state.isLoading == true) {
            return (
                <React.Fragment>
                    <div>
                        <PageLoading/>
                    </div>
                </React.Fragment>
            )
        } else {
            return (
                <React.Fragment>

                    <div className="ProcesarBoton mt-1">
                        <BotonCancelar
                            onClick={this.props.history.goBack}
                            className="ml-4"
                        />

                        <div className="ProcesarBotones">

                            <BotonPDF
                                className="ml-2 mr-2"
                                title="Guardar PDF"
                                onClick={() => this.handleSavePDF()}
                                style={{display: `${this.state.displayButton}`}}
                            />

                            <ExcelFile
                                element={
                                    <BotonExcel
                                        type="button"
                                        title="Guardar Excel"
                                        style={{display: `${this.state.displayButton}`}}/>
                                }
                                filename={`VENTAS ${this.state.nombreProducto} / ${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - ${moment(this.state.FechaFin).format("DD/MM/YYYY")}`}
                            >
                                <ExcelSheet
                                    dataSet={dataExport}
                                    name="kardexFile"
                                >
                                </ExcelSheet>
                            </ExcelFile>

                            <BotonLetras
                                className="mr-2 ml-2"
                                type="button"
                                onClick={() => this.GetVentas()}
                            >
                                Cargar
                            </BotonLetras>
                        </div>

                    </div>

                    <div className="ProcesarBotones">
                        <label className="checkbox-togglePreventa">
                            <label className="mr-2 mt-1">Stock con Comprobante</label>
                            <div className="togglePreventa mr-1">
                                <input
                                    type="checkbox"
                                    name="StockConComprobante"
                                    className="toggle-state"
                                    onChange={this.onChangeCheckBox}
                                    checked={this.state.StockConComprobante}
                                />
                                <div className="togglePreventa-inner">
                                    <div className="indicator"/>
                                </div>
                                <div className="active-bg"/>
                            </div>
                        </label>
                    </div>

                    <div className="kardex__container">
                        <div className="kardex">
                            <div className="form-group reporteVentasProd">
                                <div className="mb-4">
                                    <b className="ml-4">*Fecha Inicio</b>
                                    <div className="KardexDocumento ">
                                        <div className="input__KardexDivSmall">
                                            <input
                                                className="FechaInicio input__linea"
                                                name="FechaInicio"
                                                onChange={this.FechaChange}
                                                type="date"
                                                value={this.state.FechaInicio}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <b className="ml-4">*Fecha Fin</b>
                                    <div className="KardexDocumento ">
                                        <div className="input__KardexDivSmall">
                                            <input
                                                className="FechaFin input__linea"
                                                name="FechaFin"
                                                onChange={this.FechaChange}
                                                type="date"
                                                value={this.state.FechaFin}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {
                                this.state.sucursales.length ? (
                                    <div>
                                        <label htmlFor="idSucursal">Sucursal</label>
                                        <select name="idSucursal" id="idSucursal"
                                                className="form-control"
                                                value={this.state.idSucursal}
                                                onChange={this.onIdSucursalChange}
                                                required
                                                style={{borderStyle: "solid"}}
                                                placeholder="Seleccione una sucursal">
                                            {[...this.state.sucursales].map(s => (
                                                <option key={`opt_${s.IdSucursal}`}
                                                        value={s.IdSucursal}>{s.Nombre}</option>))}
                                        </select>
                                    </div>
                                ) : null
                            }

                            <div className="mt-3">
                                <label className="">Productos</label>
                                <SelectSearch
                                    name="IdProducto"
                                    value={this.state.IdProducto}
                                    onChange={this.handleProductoChange}
                                    options={this.ListaProductos(this.state.dataProductos)}
                                    className="select-search-box"
                                    placeholder="Seleccionar Producto"
                                    required
                                />
                            </div>

                            <SelectSearch
                                name="IdProducto"
                                value={this.state.IdProducto}
                                onChange={this.handleProductoChange}
                                //SI NO ESTA EN EL CONSTRUCTOR BIND(THIS) SE PONE (E)=>THIS.HANDLE(E)
                                options={this.ListaProductos(this.state.dataProductos)}
                                className="select-search-box"
                                placeholder="Seleccionar Producto"
                                required
                            />

                            <div className="row">
                                <div className="col-sm-auto">
                                    Sumatoria de cantidades
                                    vendidas: {this.getSumatoriaDeItemsPorAttr(data, 'Cantidad')}
                                </div>
                                <div className="col-sm-auto">
                                    Sumatoria de total: {this.getSumatoriaDeItemsPorAttr(data, 'Total')}
                                </div>
                                <div className="col-sm-auto">
                                    Sumatoria de utilidad: {this.getSumatoriaDeItemsPorAttr(data, 'totalUtilidad')}
                                </div>
                            </div>


                            <ReactTable
                                data={data}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value
                                }
                                columns={[
                                    {
                                        columns: [
                                            {
                                                Header: "Fecha Emisión",
                                                id: "FechaEmision",
                                                // accessor: "FechaEmision",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => moment(d.FechaEmision).format('DD-MM-YYYY'),
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["FechaEmision"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Cliente",
                                                id: "RazonSocial",
                                                // accessor: "RazonSocial",
                                                headerClassName: "",
                                                width: 300,
                                                accessor: d => d.RazonSocial,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["RazonSocial"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Num Documento",
                                                id: "NroTipoDocumento",
                                                // accessor: "NroTipoDocumento",
                                                headerClassName: "",
                                                width: 150,
                                                accessor: d => d.NroTipoDocumento,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["NroTipoDocumento"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Documento",
                                                id: "TipoDocumento",
                                                // accessor: "TipoDocumento",
                                                headerClassName: "",
                                                width: 80,
                                                accessor: d => d.TipoDocumento,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["TipoDocumento"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Serie",
                                                id: "Serie",
                                                // accessor: "Serie",
                                                headerClassName: "",
                                                width: 80,
                                                accessor: d => d.Serie,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["Serie"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Num Comprobante",
                                                id: "NumeroComprobante",
                                                // accessor: "NumeroComprobante",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => d.NumeroComprobante,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["NumeroComprobante"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Cantidad",
                                                id: "Cantidad",
                                                // accessor: "Cantidad",
                                                headerClassName: "",
                                                width: 55,
                                                accessor: d => d.Cantidad,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["Cantidad"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Precio",
                                                id: "Precio",
                                                // accessor: "Precio",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => d.Precio,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["Precio"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Total",
                                                id: "Total",
                                                // accessor: "Total",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => d.Total,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["Total"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Precio costo",
                                                id: "PrecioCostoConIgv",
                                                // accessor: "Total",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => d.PrecioCostoConIgv,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["PrecioCostoConIgv"]}),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Utilidad",
                                                id: "totalUtilidad",
                                                // accessor: "Total",
                                                headerClassName: "",
                                                width: 100,
                                                accessor: d => d.totalUtilidad,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {keys: ["totalUtilidad"]}),
                                                filterAll: true
                                            },
                                        ]
                                    }
                                ]}
                                defaultPageSize={20}
                                //pageSize={10}
                                className="-striped -highlight"
                                // Text de paginación
                                previousText="Anterior"
                                nextText="Siguiente"
                                loadingText="Cargando..."
                                noDataText="No se encontraron registros"
                                pageText="Página"
                                ofText="de"
                                rowsText="filas"
                                pageSizeOptions={[5, 10, 20, 25, 50, 100]}
                            />

                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default VentasPorProducto;
