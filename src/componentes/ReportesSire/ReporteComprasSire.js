import React from "react";
import moment from "moment";

const QUERY_DELAY_MS = 2000;

class ReporteComprasSire extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            telefonoSoporte: "+51933386658",
            periodoCompras: moment().format("YYYYMM"),
            loadingCompras: false,
            errorCompras: "",
            compras: [],
            totalCompras: 0,
        };
    }

    componentDidMount() {
        this.consultarCompras();
    }

    redirigirWhatsApp = () => {
        const { telefonoSoporte } = this.state;
        const mensaje = encodeURIComponent("Hola, necesito información sobre el reporte SIRE de ventas y compras.");
        const url = `https://wa.me/${telefonoSoporte}?text=${mensaje}`;
        window.open(url, '_blank');
    }

    monthToPeriodo = (monthValue) => {
        if (!monthValue || monthValue.length !== 7) return "";
        return monthValue.replace("-", "");
    }

    periodoToMonth = (periodo) => {
        if (!periodo || String(periodo).length !== 6) return "";
        return `${String(periodo).slice(0, 4)}-${String(periodo).slice(4, 6)}`;
    }

    fetchSire = async (tipo, periodo) => {
        const response = await fetch(`/api/sire/sunat/${tipo}/${periodo}`);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            const msg = data && data.msg ? data.msg : `Error consultando ${tipo}`;
            throw new Error(msg);
        }

        return data;
    }

    consultarCompras = async () => {
        const { periodoCompras } = this.state;

        if (!/^\d{6}$/.test(periodoCompras)) {
            this.setState({ errorCompras: "Periodo de compras invalido. Formato: YYYYMM" });
            return;
        }

        this.setState({ loadingCompras: true, errorCompras: "" });

        try {
            await new Promise(resolve => setTimeout(resolve, QUERY_DELAY_MS));
            const data = await this.fetchSire("compras", periodoCompras);

            this.setState({
                compras: Array.isArray(data.data) ? data.data : [],
                totalCompras: Number(data.total_registros || 0),
                loadingCompras: false,
            });
        } catch (error) {
            this.setState({
                loadingCompras: false,
                errorCompras: error.message || "No se pudo consultar compras",
                compras: [],
                totalCompras: 0,
            });
        }
    }

    formatMoney = (value, currency) => {
        const safeCurrency = currency === "USD" ? "USD" : "PEN";
        const num = Number(value || 0);

        return new Intl.NumberFormat("es-PE", {
            style: "currency",
            currency: safeCurrency,
            minimumFractionDigits: 2,
        }).format(num);
    }

    renderComprasTable = () => {
        const { compras } = this.state;

        if (!compras.length) {
            return <div className="alert alert-light mb-0">No hay compras para el periodo consultado.</div>;
        }

        return (
            <div className="table-responsive">
                <table className="table table-sm table-striped table-bordered mb-0">
                    <thead className="thead-light">
                    <tr>
                        <th>Fecha</th>
                        <th>Tipo</th>
                        <th>Serie</th>
                        <th>Numero</th>
                        <th>RUC Proveedor</th>
                        <th>Razon Social</th>
                        <th>Total</th>
                        <th>Moneda</th>
                    </tr>
                    </thead>
                    <tbody>
                    {compras.map((item, idx) => (
                        <tr key={`${item.serie}-${item.numero}-${idx}`}>
                            <td>{item.fecha_emision}</td>
                            <td>{item.tipo_doc}</td>
                            <td>{item.serie}</td>
                            <td>{item.numero}</td>
                            <td>{item.ruc_proveedor}</td>
                            <td>{item.razon_social}</td>
                            <td className="text-right">{this.formatMoney(item.total, item.moneda)}</td>
                            <td>{item.moneda}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        );
    }

    render() {
        const {
            loadingCompras,
            errorCompras,
            periodoCompras,
            totalCompras,
        } = this.state;

        return (
            <>
                <div className="py-3">
                    <div className="mb-4 text-center">
                        <h4 className="text-muted mb-2">Reporte SIRE de Compras</h4>
                        <p className="text-muted mb-0">Consulta directa a SUNAT por periodo.</p>
                    </div>

                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Compras</h5>
                            <span className="badge badge-info">{totalCompras} registros</span>
                        </div>
                        <div className="card-body">
                            <div className="form-row align-items-end mb-3">
                                <div className="col-md-3 mb-2 mb-md-0">
                                    <label className="mb-1">Periodo</label>
                                    <input
                                        type="month"
                                        className="form-control"
                                        value={this.periodoToMonth(periodoCompras)}
                                        onChange={(e) => this.setState({ periodoCompras: this.monthToPeriodo(e.target.value) })}
                                    />
                                </div>
                                <div className="col-md-2">
                                    <button className="btn btn-primary btn-block" onClick={this.consultarCompras} disabled={loadingCompras}>
                                        {loadingCompras ? "Consultando..." : "Consultar"}
                                    </button>
                                </div>
                            </div>

                            {errorCompras ? <div className="alert alert-danger">{errorCompras}</div> : null}
                            {loadingCompras ? <div className="text-muted">Cargando compras...</div> : this.renderComprasTable()}
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: '430px' }}>
                        <div className="card-body text-center">
                            <h5 className="card-title mb-3" style={{ color: '#01A59C' }}>
                                <i className="fas fa-headset mr-2"></i>
                                Soporte Técnico
                            </h5>
                            <p className="card-text mb-4">
                                Si hay inconsistencias en SIRE o necesitas ayuda, contáctanos.
                            </p>

                            <button
                                className="btn btn-success btn-lg w-100"
                                onClick={this.redirigirWhatsApp}
                                style={{
                                    backgroundColor: '#01A59C',
                                    borderColor: '#01A59C',
                                    borderRadius: '25px'
                                }}
                            >
                                <i className="fab fa-whatsapp mr-2"></i>
                                Contactar por WhatsApp
                            </button>
                        </div>
                    </div>
                </div>            
            </>
        )
    }
}

export default ReporteComprasSire;