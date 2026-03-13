import moment from 'moment';
import React, {Component} from 'react';
import ReactTable from 'react-table';
import 'react-table/react-table.css';
import matchSorter from 'match-sorter';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import ReactExport from 'react-data-export';
import ReporteEgresoStats from './ReporteProductosMovStats';

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ReporteMovAlmacenProductos extends Component {

    constructor(props) {
        super(props);
        this.state = {
            reporteEgreso: [],
            FechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            FechaFin: moment(new Date()).format('YYYY-MM-DD'),
            IdTipoMov: 2,
            idSucursal: 0,
            sucursales: [],
            loading: false,
            error: null,
            loadingSucursales: false,
            dataExcelReport: this.getDataEgresoExportExcel([]),
            excelDataReady: false,
        };
        this.handleFechaInicio = this.handleFechaInicio.bind(this);
        this.handleFechaFin = this.handleFechaFin.bind(this);
        this.onClickGenerarReporte = this.onClickGenerarReporte.bind(this);
        this.handleSavePDF = this.handleSavePDF.bind(this);

    }

    componentDidMount() {
        this.fetchSucursales();
    }

    fetchSucursales = async () => {
        this.setState({ loadingSucursales: true, error: null });

        try {
            const response = await fetch('/api/sucursales/SucursalEmpresa');
            if (!response.ok) {
                throw new Error(`Error en sucursales: ${response.status}`);
            }

            const data = await response.json();
            const sucursales = Array.isArray(data) ? data : [];

            this.setState({
                sucursales,
                idSucursal: sucursales.length > 0 ? Number(sucursales[0].IdSucursal) : 0,
                loadingSucursales: false
            });
        } catch (error) {
            this.setState({ loadingSucursales: false, error: error.message });
        }
    }

    handleFechaInicio(e) {
        let fechaInicio = e.target.value.length ? e.target.value : moment(new Date()).format('YYYY-MM-DD');
        let fechaFin = this.state.FechaFin.length ? this.state.FechaFin : moment(new Date()).format('YYYY-MM-DD');
        this.setState({
            FechaInicio: fechaInicio,
            FechaFin: fechaFin
        });
    }

    handleFechaFin(e) {
        let fechaInicio = this.state.FechaInicio.length ? this.state.FechaInicio : moment(new Date()).format('YYYY-MM-DD');
        let fechaFin = e.target.value.length ? e.target.value : moment(new Date()).format('YYYY-MM-DD');
        this.setState({
            FechaInicio: fechaInicio,
            FechaFin: fechaFin
        });
    }

    fetchEgresoProductos = async (IdSucursal, FechaInicio, FechaFin, IdTipoMov) => {
        this.setState({loading: true, error: null});

        try {
            const response = await fetch(`/api/movimientosalmacen/productos/egreso/?IdSucursal=${IdSucursal}&FechaInicio=${FechaInicio}&FechaFin=${FechaFin}&IdTipoMov=${IdTipoMov}`);
            
            if (!response.ok) {
                throw new Error(`Error en la solicitud: ${response.statusText}`);
            }

            const data = await response.json();
            const reporteEgreso = Array.isArray(data) ? data : (Array.isArray(data?.respuesta) ? data.respuesta : []);

            this.setState({
                reporteEgreso,
                loading: false,
                dataExcelReport: this.getDataEgresoExportExcel(reporteEgreso),
                excelDataReady: reporteEgreso.length > 0
            });
        } catch (error) {
            console.error('Error fetching egreso productos:', error);
            this.setState({
                error: error.message,
                loading: false,
                dataExcelReport: this.getDataEgresoExportExcel([]),
                excelDataReady: false
            });
        }
    }

    onClickGenerarReporte() {
        const { idSucursal, FechaInicio, FechaFin, IdTipoMov } = this.state;

        if (!idSucursal || Number(idSucursal) === 0) {
            this.setState({ error: 'Debe seleccionar una sucursal' });
            return;
        }

        this.fetchEgresoProductos(idSucursal, FechaInicio, FechaFin, IdTipoMov);
    }

    getNombreSucursal() {
        const sucursal = this.state.sucursales.find(s => Number(s.IdSucursal) === Number(this.state.idSucursal));
        return sucursal ? sucursal.Nombre : 'No especificada';
    }

    sanitizeValue(value) {
        if (value === null || value === undefined) {
            return '';
        }
        if (typeof value === 'number') {
            return value;
        }
        if (typeof value === 'string') {
            return value.trim().replace(/[\x00-\x1F\x7F-\x9F]/g, '');
        }
        return String(value);
    }

    getDataEgresoExportExcel(dataSet) {
        if (!Array.isArray(dataSet) || dataSet.length === 0) {
            return [{
                columns: [
                    { title: 'Nro Movimiento', width: { wpx: 120 } },
                    { title: 'Fecha Movimiento', width: { wpx: 140 } },
                    { title: 'Tipo Transacción', width: { wpx: 180 } },
                    { title: 'Descripción', width: { wpx: 220 } },
                    { title: 'Producto', width: { wpx: 240 } },
                    { title: 'Presentación', width: { wpx: 140 } },
                    { title: 'Cantidad', width: { wpx: 90 } },
                    { title: 'Precio', width: { wpx: 90 } },
                    { title: 'Total', width: { wpx: 90 } },
                    { title: 'Usuario', width: { wpx: 120 } }
                ],
                data: []
            }];
        }

        const data = dataSet.map(row => ([
            { value: this.sanitizeValue(row.Numero) },
            { value: this.sanitizeValue(row.FechaMovimiento ? moment(row.FechaMovimiento).format('DD/MM/YYYY HH:mm') : '') },
            { value: this.sanitizeValue(row.TipoTransaccion) },
            { value: this.sanitizeValue(row.Glosa) },
            { value: this.sanitizeValue(row.Producto) },
            { value: this.sanitizeValue(row.Presentacion) },
            { value: this.sanitizeValue(parseFloat(row.Cantidad || 0).toFixed(2)), style: { alignment: { horizontal: 'right' } } },
            { value: this.sanitizeValue(parseFloat(row.Precio || 0).toFixed(2)), style: { alignment: { horizontal: 'right' } } },
            { value: this.sanitizeValue(parseFloat(row.Total || 0).toFixed(2)), style: { alignment: { horizontal: 'right' } } },
            { value: this.sanitizeValue(row.Usuario) }
        ]));

        return [{
            columns: [
                { title: 'Nro Movimiento', width: { wpx: 120 } },
                { title: 'Fecha Movimiento', width: { wpx: 140 } },
                { title: 'Tipo Transacción', width: { wpx: 180 } },
                { title: 'Descripción', width: { wpx: 220 } },
                { title: 'Producto', width: { wpx: 240 } },
                { title: 'Presentación', width: { wpx: 140 } },
                { title: 'Cantidad', width: { wpx: 90 } },
                { title: 'Precio', width: { wpx: 90 } },
                { title: 'Total', width: { wpx: 90 } },
                { title: 'Usuario', width: { wpx: 120 } }
            ],
            data
        }];
    }

    handleSavePDF() {
        const { reporteEgreso, FechaInicio, FechaFin, IdTipoMov } = this.state;
        const tipoMovTexto = Number(IdTipoMov) === 1 ? 'INGRESO' : 'EGRESO';

        if (!reporteEgreso || reporteEgreso.length === 0) {
            this.setState({ error: 'No hay datos para exportar a PDF' });
            return;
        }

        try {
            const doc = new jsPDF({
                format: 'a4',
                orientation: 'landscape'
            });

            const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
            const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text(`REPORTE DE ${tipoMovTexto} DE ALMACÉN`, pageWidth / 2, 15, { align: 'center' });

            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text(`Período: ${moment(FechaInicio).format('DD/MM/YYYY')} - ${moment(FechaFin).format('DD/MM/YYYY')}`, 14, 25);
            doc.text(`Sucursal: ${this.getNombreSucursal()}`, 14, 32);

            const dataPdf = reporteEgreso.map(item => ({
                numero: item.Numero || '',
                fechaMovimiento: item.FechaMovimiento ? moment(item.FechaMovimiento).format('DD/MM/YYYY HH:mm') : '',
                tipoTransaccion: item.TipoTransaccion || '',
                glosa: item.Glosa || '',
                producto: item.Producto || '',
                presentacion: item.Presentacion || '',
                cantidad: parseFloat(item.Cantidad || 0).toFixed(2),
                precio: parseFloat(item.Precio || 0).toFixed(2),
                total: parseFloat(item.Total || 0).toFixed(2),
                usuario: item.Usuario || ''
            }));

            doc.autoTable({
                body: dataPdf,
                theme: 'grid',
                startY: 40,
                styles: {
                    fontSize: 8,
                    cellPadding: 2,
                    lineColor: [0, 0, 0],
                    lineWidth: 0.1
                },
                columnStyles: {
                    numero: { cellWidth: 28 },
                    fechaMovimiento: { cellWidth: 30 },
                    tipoTransaccion: { cellWidth: 35 },
                    glosa: { cellWidth: 42 },
                    producto: { cellWidth: 42 },
                    presentacion: { cellWidth: 25 },
                    cantidad: { cellWidth: 18, halign: 'right' },
                    precio: { cellWidth: 18, halign: 'right' },
                    total: { cellWidth: 18, halign: 'right' },
                    usuario: { cellWidth: 22 }
                },
                columns: [
                    { header: 'NRO MOV.', dataKey: 'numero' },
                    { header: 'FECHA', dataKey: 'fechaMovimiento' },
                    { header: 'TIPO TRANS.', dataKey: 'tipoTransaccion' },
                    { header: 'DESCRIPCIÓN', dataKey: 'glosa' },
                    { header: 'PRODUCTO', dataKey: 'producto' },
                    { header: 'PRESENT.', dataKey: 'presentacion' },
                    { header: 'CANT.', dataKey: 'cantidad' },
                    { header: 'PRECIO', dataKey: 'precio' },
                    { header: 'TOTAL', dataKey: 'total' },
                    { header: 'USUARIO', dataKey: 'usuario' }
                ],
                headStyles: {
                    fillColor: [41, 128, 185],
                    textColor: 255,
                    fontStyle: 'bold',
                    fontSize: 9,
                    halign: 'center'
                },
                alternateRowStyles: {
                    fillColor: [245, 245, 245]
                }
            });

            doc.setFontSize(8);
            doc.setFont('helvetica', 'italic');
            doc.text(`Generado: ${moment().format('DD/MM/YYYY HH:mm:ss')}`, 14, pageHeight - 10);
            doc.text('Contatrib ERP', pageWidth - 14, pageHeight - 10, { align: 'right' });

            doc.save(`Reporte${tipoMovTexto}Almacen_${moment().format('YYYYMMDD_HHmmss')}.pdf`);
        } catch (error) {
            console.error('Error generando PDF:', error);
            this.setState({ error: 'Error al generar el PDF' });
        }
    }


    render(){
        const {
            reporteEgreso,
            FechaInicio,
            FechaFin,
            IdTipoMov,
            idSucursal,
            sucursales,
            loading,
            error,
            loadingSucursales,
            dataExcelReport,
            excelDataReady
        } = this.state;

        const tipoMovTexto = Number(IdTipoMov) === 1 ? 'Ingreso' : 'Egreso';

        return (
            <>
              <section className="ventas-fpay-section">
                    <div className="pt-5">
                        <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2 mt-3">
                            <span className="align-self-center letra-fecha-fpay">Desde: </span>
                            <input
                                type="date"
                                onChange={this.handleFechaInicio}
                                value={FechaInicio}
                                className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
                            />
                            <span className="align-self-center letra-fecha-fpay">Hasta: </span>
                            <input
                                type="date"
                                onChange={this.handleFechaFin}
                                value={FechaFin}
                                className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
                            />
                        </div>
                    </div>
                    
                    <div className="container mb-4">
                        <div className="row mb-3 align-items-center">
                            <div className="col-12 col-md-6 mb-2 mb-md-0">
                                <h3 className="mb-0">Reporte Productos de {tipoMovTexto} de Almacén</h3>
                            </div>
                        </div>

                        <div className="mb-3">
                            <div className="caja-fondo-blanco-m-2 col-sm">
                                <label className="sucursal-text-color pad-15-fpay" htmlFor="IdTipoMov">
                                    Tipo de Movimiento
                                </label>
                                <select
                                    name="IdTipoMov"
                                    id="IdTipoMov"
                                    className="form-control"
                                    value={IdTipoMov}
                                    onChange={e => this.setState({IdTipoMov: Number(e.target.value), reporteEgreso: [], excelDataReady: false, dataExcelReport: this.getDataEgresoExportExcel([])})}
                                    disabled={loading}
                                >
                                    <option value={1}>Ingreso</option>
                                    <option value={2}>Egreso</option>
                                </select>
                            </div>
                        </div>
                        
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <div className="mb-3">
                            <div className="caja-fondo-blanco-m-2 col-sm">
                                <label className="sucursal-text-color pad-15-fpay" htmlFor="idSucursal">
                                    Sucursal
                                </label>
                                <select 
                                    name="idSucursal" 
                                    id="idSucursal" 
                                    className="form-control"
                                    value={idSucursal}
                                    onChange={e => this.setState({idSucursal: Number(e.target.value)})}
                                    disabled={loadingSucursales || loading}
                                >
                                    <option value="0">Seleccione una sucursal</option>
                                    {sucursales.map(s => (
                                        <option key={`opt_${s.IdSucursal}`} value={s.IdSucursal}>
                                            {s.Nombre}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        
                        <div className="d-flex justify-content-between mb-3">
                            <button 
                                className="boton__Rojo mr-2" 
                                onClick={this.handleSavePDF}
                                disabled={!reporteEgreso || reporteEgreso.length === 0}
                                title={!reporteEgreso || reporteEgreso.length === 0 ? 'Genere el reporte primero' : 'Exportar a PDF'}
                            >
                                <i className="fas fa-file-pdf"/>
                            </button>

                            {excelDataReady && reporteEgreso && reporteEgreso.length > 0 ? (
                                <ExcelFile
                                    element={
                                        <button className="boton__verdeOscuro">
                                            <i className="fas fa-file-excel"/>
                                        </button>
                                    }
                                    filename={`Reporte${tipoMovTexto}Almacen_${moment().format('YYYYMMDD_HHmmss')}`}
                                >
                                    <ExcelSheet
                                        dataSet={dataExcelReport}
                                        name={tipoMovTexto}
                                    />
                                </ExcelFile>
                            ) : (
                                <button 
                                    className="boton__verdeOscuro"
                                    style={{opacity: 0.5, cursor: 'not-allowed'}} 
                                    disabled
                                    title="Genere el reporte primero"
                                >
                                    <i className="fas fa-file-excel"/>
                                </button>
                            )}

                            <button 
                                onClick={this.onClickGenerarReporte}
                                className="btn btn-outline-primary btn-verde-mfp"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                                        Generando...
                                    </>
                                ) : (
                                    "Generar"
                                )}
                            </button>
                        </div>

                        <ReporteEgresoStats reporteEgreso={reporteEgreso} tipoMovTexto={tipoMovTexto} />
                        
                        <ReactTable
                            id="table-reporte-egreso-almacen"
                            data={reporteEgreso}
                            filterable
                            loading={loading}
                            defaultFilterMethod={(filter, row) =>
                                String(row[filter.id] || '')
                                    .toLowerCase()
                                    .includes(String(filter.value || '').toLowerCase())
                            }
                            columns={[
                                {
                                    columns: [
                                        {
                                            Header: "Nro Movimiento",
                                            id: "Numero",
                                            width:130,
                                            accessor: d => d.Numero || '',
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {keys: ["Numero"]}),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Fecha Movimiento",
                                            id: "FechaMovimiento",
                                            width:110,
                                            accessor: d => d.FechaMovimiento
                                                ? moment(d.FechaMovimiento).format('DD/MM/YYYY HH:mm')
                                                : '',
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["FechaMovimiento"]
                                                }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Tipo Transacción",
                                            id: "TipoTransaccion",
                                            accessor: d => d.TipoTransaccion || '',
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["TipoTransaccion"]
                                                }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Descripcion",
                                            id: "Glosa",
                                            accessor: d => d.Glosa || '',
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Glosa"]
                                                }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Producto",
                                            id: "Producto",
                                            accessor: d => d.Producto || '',
                                            width: 250,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Producto"]
                                                }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Presentación",
                                            id: "Presentacion",
                                            accessor: d => d.Presentacion || '',
                                            width: 150,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Presentacion"]
                                                }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Cantidad",
                                            id: "Cantidad",
                                            accessor: d => parseFloat(d.Cantidad || 0).toFixed(2),
                                            width: 100,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Cantidad"]
                                                }),
                                            filterAll: true,
                                            getProps: () => {
                                                return {
                                                    style: {
                                                        textAlign: "right"
                                                    }
                                                };
                                            }
                                        },
                                        {
                                            Header: "Precio",
                                            id: "Precio",
                                            accessor: d => parseFloat(d.Precio || 0).toFixed(2),
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Precio"]
                                                }),
                                            filterAll: true,
                                            getProps: () => {
                                                return {
                                                    style: {
                                                        textAlign: "right"
                                                    }
                                                };
                                            }
                                        },
                                        {
                                            Header: "Total",
                                            id: "Total",
                                            accessor: d => parseFloat(d.Total || 0).toFixed(2),
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Total"]
                                                }),
                                            filterAll: true,
                                            getProps: () => {
                                                return {
                                                    style: {
                                                        textAlign: "right"
                                                    }
                                                };
                                            }
                                        },
                                        {
                                            Header: "Usuario",
                                            id: "Usuario",
                                            accessor: d => d.Usuario || '',
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, {
                                                    keys: ["Usuario"]
                                                }),
                                            filterAll: true
                                        }
                                        // {
                                        //     Header: "Sucursal",
                                        //     id: "Sucursal",
                                        //     accessor: d => d.Sucursal || '',
                                        //     filterMethod: (filter, rows) =>
                                        //         matchSorter(rows, filter.value, {
                                        //             keys: ["Sucursal"]
                                        //         }),
                                        //     filterAll: true,
                                        // }
                                    ]
                                }
                            ]}
                            defaultPageSize={10}
                            className="-striped -highlight"
                            previousText="Anterior"
                            nextText="Siguiente"
                            noDataText={loading ? "Cargando..." : "No se encontraron registros"}
                            loadingText="Cargando..."
                            ofText="de"
                            rowsText="filas"
                            pageText="Página"
                            pageSizeOptions={[10, 20, 25, 50, 100]}
                        />
                    </div>
                </section>
            </>
        )
    }


}
export default ReporteMovAlmacenProductos;