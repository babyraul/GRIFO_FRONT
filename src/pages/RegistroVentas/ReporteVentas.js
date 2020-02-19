import React, { Component } from "react";
import "react-moment";
import moment from "moment";

class ReporteVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ReporteVentasRango: null,
      ReporteTotalVentasRango: null,
      ReporteVentasClienteRango: null,
      ReporteVentasModalidadPago: null
    };

    this.getReporteVentasRango = this.getReporteVentasRango.bind(this);
    this.getReporteTotalVentasRango = this.getReporteTotalVentasRango.bind(this);
    this.getReporteVentasClienteRango = this.getReporteVentasClienteRango.bind(this);
    this.getReporteVentasModalidadPago = this.getReporteVentasModalidadPago.bind(this);
  }
  componentDidMount() {
    const Fecha = new Date();
    // this.getReporteVentasRango(moment(Fecha).format("YYYY-MM-DD"),moment(Fecha).format("YYYY-MM-DD"))
    this.getReporteVentasRango("2020-01-01", "2020-02-19");
    this.getReporteTotalVentasRango("2020-01-01", "2020-02-19");
    this.getReporteVentasClienteRango("2020-01-01", "2020-02-19", 287);
    this.getReporteVentasModalidadPago("2020-01-01", "2020-02-19", 1);
  }
  async getReporteVentasRango(Inicio, Fin) {
    try {
      const response = await fetch(
        `/api/ventas/reporte/ventas/fecha/${Inicio}/${Fin}`
      );
      const ReporteVentasRango = await response.json();
      this.setState({
        ReporteVentasRango: ReporteVentasRango.respuesta,
        isLoading: false
      });
      return ReporteVentasRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteTotalVentasRango(Inicio, Fin) {
    try {
      const response = await fetch(
        `/api/ventas/reporte/total/fecha/${Inicio}/${Fin}`
      );
      const ReporteTotalVentasRango = await response.json();
      this.setState({
        ReporteTotalVentasRango: 
          ReporteTotalVentasRango.respuesta[0].Total.toLocaleString("en", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }),
        isLoading: false
      });
      return ReporteTotalVentasRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteVentasClienteRango(Inicio, Fin, IdCliente) {
    try {
      const response = await fetch(
        `/api/ventas/reporte/cliente/fecha/${Inicio}/${Fin}/${IdCliente}`
      );
      const ReporteVentasClienteRango = await response.json();
      this.setState({
        ReporteVentasClienteRango: ReporteVentasClienteRango.respuesta,
        isLoading: false
      });
      return ReporteVentasClienteRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteVentasModalidadPago(Inicio, Fin, IdModalidadPago) {
    try {
      const response = await fetch(
        `/api/ventas/reporte/modalidad/fecha/${Inicio}/${Fin}/${IdModalidadPago}`
      );
      const ReporteVentasModalidadPago = await response.json();
      this.setState({
        ReporteVentasModalidadPago: ReporteVentasModalidadPago.respuesta,
        isLoading: false
      });
      return ReporteVentasModalidadPago;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  render() {
    return <>
    <div>Reportes de Ventas Personalizados</div>    
    </>;
  }
}

export default ReporteVentas;
