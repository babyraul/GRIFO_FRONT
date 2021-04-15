import React, {Component} from "react";
import ValesUI from "./ValesUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import jsPDF from "jspdf";
import moment from "moment";

class Vales extends Component {
    constructor(props) {
        super(props);
        this.state = {
            vales: [],
            IdVale: null,
            fecha: moment(new Date()).format("YYYY-MM-DD")
        };

        this.getVales = this.getVales.bind(this);
        this.handleVerVale = this.handleVerVale.bind(this);
        this.handleSavePDF = this.handleSavePDF.bind(this);
        this.anularValeHandler = this.anularValeHandler.bind(this);
        this.onChangeFechaHandler = this.onChangeFechaHandler.bind(this);
    }

    componentDidMount() {
        this.getVales(this.state.fecha);
    }

    async anularValeHandler(idVale) {
        this.setState({isLoading: true});
        let res = await fetch(`/api/vales/anular-vale/${idVale}`)
        let json = await res.json();
        this.getVales();
    }


    getVales(fecha) {
        this.setState({isLoading: true})
        fetch(`/api/vales/pendientes?fecha=${fecha}`)
            .then(response => response.json())
            .then(vales => {
                    this.setState({
                        vales: vales.respuesta,
                        isLoading: false
                    })
                }
            )
            .catch(error => this.setState({error, isLoading: false}));
    }

    handleVerVale(IdVale) {
        return () => {
            this.props.history.push(`/vales/get/${IdVale}`)
        }
    }

    handleSavePDF() {
        let doc = new jsPDF({});
        var pageHeight =
            doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
            doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(14);
        doc.text("REPORTE DE VALES", 85, 10);
        doc.autoTable({
            body: this.state.vales,
            theme: "grid",
            columnStyles: {
                Total: {
                    columnWidth: "wrap",
                    overflow: "linebreak",
                    halign: "right",
                    valign: "middle"
                }
            },
            columns: [
                {header: 'Fecha', dataKey: 'FechaEmision'},
                {header: 'Tipo Comprobante', dataKey: 'TipoComprobante'},
                {header: 'Serie', dataKey: 'Serie'},
                {header: 'Numero', dataKey: 'NumeroComprobante'},
                {header: 'Moneda', dataKey: 'Abreviatura'},
                {header: 'Total', dataKey: 'Total'}
            ]
        });
        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

        doc.save("reporte_vales.pdf");
    }

    onChangeFechaHandler(e) {
        this.setState({fecha: e.target.value});
        this.getVales(e.target.value);
    }

    render() {
        return (
            <div>
                <div className="container mt-3">
                    <div className="row">
                        <div className="col-sm-auto">
                            Filtrar por fecha
                        </div>
                        <div className="col-sm">
                            <input type="date" onChange={this.onChangeFechaHandler} className="form-control"
                                   value={this.state.fecha}/>
                        </div>
                    </div>
                </div>
                {this.state.isLoading ? (
                    <div className="d-flex justify-content-center">
                        <div className="spinner-border" role="status">
                        </div>
                    </div>
                ) : <ValesUI
                    {...this.state}
                    handleVerVale={this.handleVerVale}
                    handleAnularVale={this.anularValeHandler}
                    pdfViewer={this.handleSavePDF}
                />}

            </div>
        );
    }
}

export default Vales;
