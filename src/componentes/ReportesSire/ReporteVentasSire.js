import React from "react";
import moment from "moment";

const QUERY_DELAY_MS = 2000;

class ReporteVentasSire extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            telefonoSoporte: "+51933386658",
            periodoVentas: moment().format("YYYYMM"),
            loadingVentas: false,
            errorVentas: "",
            ventas: [],
            totalVentas: 0,
        };
    }

    componentDidMount() {
        this.consultarVentas();
    }

    redirigirWhatsApp = () => {
        const { telefonoSoporte } = this.state;
        const mensaje = encodeURIComponent("Hola, necesito informacion sobre el reporte SIRE de ventas.");
        const url = `https://wa.me/${telefonoSoporte}?text=${mensaje}`;
        window.open(url, "_blank");
    }

    monthToPeriodo = (monthValue) => {
        if (!monthValue || monthValue.length !== 7) return "";
        return monthValue.replace("-", "");
    }

    periodoToMonth = (periodo) => {
        if (!periodo || String(periodo).length !== 6) return "";
        return `${String(periodo).slice(0, 4)}-${String(periodo).slice(4, 6)}`;
    }

    fetchSireVentas = async (periodo) => {
        const response = await fetch(`/api/sire/sunat/ventas/${periodo}`);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            const msg = data && data.msg ? data.msg : "Error consultando ventas";
            throw new Error(msg);
        }

        return data;
    }

    consultarVentas = async () => {
        const { periodoVentas } = this.state;

        if (!/^\d{6}$/.test(periodoVentas)) {
            this.setState({ errorVentas: "Periodo de ventas invalido. Formato: YYYYMM" });
            return;
        }

        this.setState({ loadingVentas: true, errorVentas: "" });

        try {
            await new Promise(resolve => setTimeout(resolve, QUERY_DELAY_MS));
            const data = await this.fetchSireVentas(periodoVentas);

            this.setState({
                ventas: Array.isArray(data.data) ? data.data : [],
                totalVentas: Number(data.total_registros || 0),
                loadingVentas: false,
            });
        } catch (error) {
            this.setState({
                loadingVentas: false,
                errorVentas: error.message || "No se pudo consultar ventas",
                ventas: [],
                totalVentas: 0,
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

    renderVentasTable = () => {
        const { ventas } = this.state;

        if (!ventas.length) {
            return <div className="alert alert-light mb-0">No hay ventas para el periodo consultado.</div>;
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
                        <th>RUC Cliente</th>
                        <th>Razon Social</th>
                        <th>Total</th>
                        <th>Moneda</th>
                    </tr>
                    </thead>
                    <tbody>
                    {ventas.map((item, idx) => (
                        <tr key={`${item.serie}-${item.numero}-${idx}`}>
                            <td>{item.fecha_emision}</td>
                            <td>{item.tipo_doc}</td>
                            <td>{item.serie}</td>
                            <td>{item.numero}</td>
                            <td>{item.ruc_cliente}</td>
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
            loadingVentas,
            errorVentas,
            periodoVentas,
            totalVentas,
        } = this.state;

        return (
            <>
                <div className="py-3">
                    <div className="mb-4 text-center">
                        <h4 className="text-muted mb-2">Reporte SIRE de Ventas</h4>
                        <p className="text-muted mb-0">Consulta directa a SUNAT por periodo.</p>
                    </div>

                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Ventas</h5>
                            <span className="badge badge-success">{totalVentas} registros</span>
                        </div>
                        <div className="card-body">
                            <div className="form-row align-items-end mb-3">
                                <div className="col-md-3 mb-2 mb-md-0">
                                    <label className="mb-1">Periodo</label>
                                    <input
                                        type="month"
                                        className="form-control"
                                        value={this.periodoToMonth(periodoVentas)}
                                        onChange={(e) => this.setState({ periodoVentas: this.monthToPeriodo(e.target.value) })}
                                    />
                                </div>
                                <div className="col-md-2">
                                    <button className="btn btn-primary btn-block" onClick={this.consultarVentas} disabled={loadingVentas}>
                                        {loadingVentas ? "Consultando..." : "Consultar"}
                                    </button>
                                </div>
                            </div>

                            {errorVentas ? <div className="alert alert-danger">{errorVentas}</div> : null}
                            {loadingVentas ? <div className="text-muted">Cargando ventas...</div> : this.renderVentasTable()}
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: "430px" }}>
                        <div className="card-body text-center">
                            <h5 className="card-title mb-3" style={{ color: "#01A59C" }}>
                                <i className="fas fa-headset mr-2"></i>
                                Soporte Tecnico
                            </h5>
                            <p className="card-text mb-4">
                                Si hay inconsistencias en SIRE o necesitas ayuda, contactanos.
                            </p>

                            <button
                                className="btn btn-success btn-lg w-100"
                                onClick={this.redirigirWhatsApp}
                                style={{
                                    backgroundColor: "#01A59C",
                                    borderColor: "#01A59C",
                                    borderRadius: "25px",
                                }}
                            >
                                <i className="fab fa-whatsapp mr-2"></i>
                                Contactar por WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </>
        );
    }
}

export default ReporteVentasSire;
