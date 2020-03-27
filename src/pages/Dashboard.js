import React, { Component } from "react";
import logo from "../componentes/images/mifacturaperu.png";
import "./styles/Dashboard.css";
import "react-moment";
import moment from "moment";
import { LineChart, Line, CartesianGrid,XAxis,YAxis, Tooltip} from 'recharts';
import {round} from "../Global";




class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      TotalVentas: null,
      TotalProductosAgotarStock: null,
      TotalProductosVales: null,
      ReporteVentasRango: [],
      FechaInicio: moment().add(-30, 'days'),
      FechaFin: new Date(),
    };

    this.getTotalVentasTurnoEmpresa = this.getTotalVentasTurnoEmpresa.bind(
      this
    );
    this.getTotalProductosValesEmpresa = this.getTotalProductosValesEmpresa.bind(
      this
    );
    this.getTotalProductosPorAgotarStockEmpresa = this.getTotalProductosPorAgotarStockEmpresa.bind(
      this
    );

    this.handleVerProductosAgotarStock = this.handleVerProductosAgotarStock.bind(
      this
    );

    this.handleIrProcesarVales = this.handleIrProcesarVales.bind(
      this
    );

    this.handleVerVentasTurnosActivosEmpresa = this.handleVerVentasTurnosActivosEmpresa.bind(
      this
    );

    this.handleVerProductosAgotarStock = this.handleVerProductosAgotarStock.bind(
      this
    );
    this.handleIrProductosMasVendidos = this.handleIrProductosMasVendidos.bind(
      this
    );
    this.handleReportesStock = this.handleReportesStock.bind(
      this
    );
    this.getReporteVentasRango = this.getReporteVentasRango.bind(this);
  }

  componentDidMount() {
    let Inicio = moment(this.state.FechaInicio).format("YYYY-MM-DD");
    let Fin = moment(this.state.FechaFin).format("YYYY-MM-DD");
    
    this.getReporteVentasRango(Inicio, Fin);

    this.getTotalVentasTurnoEmpresa();
    this.getTotalProductosValesEmpresa();
    this.getTotalProductosPorAgotarStockEmpresa();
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

  async getTotalVentasTurnoEmpresa() {
    try {
      const response = await fetch(`/api/dashboard/get/totalventas`);
      const TotalVentas = await response.json();
      this.setState({
        TotalVentas: TotalVentas.respuesta[0].Total,
        isLoading: false
      });
      return TotalVentas;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }
  async getTotalProductosValesEmpresa() {
    try {
      const response = await fetch(`/api/dashboard/get/totalproductosvales`);
      const TotalProductosVales = await response.json();
      this.setState({
        TotalProductosVales: TotalProductosVales.respuesta[0].Total,
        isLoading: false
      });
      return TotalProductosVales;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }
  async getTotalProductosPorAgotarStockEmpresa() {
    try {
      const response = await fetch(
        `/api/dashboard/get/totalproductosagotarstock`
      );
      const TotalProductosAgotarStock = await response.json();
      this.setState({
        TotalProductosAgotarStock: TotalProductosAgotarStock.respuesta[0].Total,
        isLoading: false
      });
      return TotalProductosAgotarStock;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  handleVerProductosAgotarStock(){
    this.props.history.push("/dashboard/productosporagotarstock/")
  }

  handleIrProcesarVales(){
    this.props.history.push("/procesarvales/")
  }

  handleVerVentasTurnosActivosEmpresa(){
    this.props.history.push("/dashboard/ventas/turnosactivos/empresa")
  }
  handleIrProductosMasVendidos(){
    this.props.history.push("/dashborad/productosmasvendidos")
  }
  handleReportesStock(){
    this.props.history.push("/dashborad/reportesstock")
  }
  

  render() {
const reporteChart = this.state.ReporteVentasRango.map(venta => {
  return { FechaEmision: venta.FechaEmision, Total: round(venta.Total,2)  };
});

    const renderLineChart = (
      <LineChart width={800} height={250} data={reporteChart} margin={{ top: 2, right: 20, bottom: 2, left: 0 }}>
        <Line type="monotone" dataKey="Total" stroke="#01a59c" />
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <XAxis dataKey="FechaEmision" />
        <YAxis />
        <Tooltip />
      </LineChart>
    );

    return (
      <>
        <div className="dashboard">
          <h4 className="align-self-center mt-5">Ventas del Último Mes</h4>
            {renderLineChart}
          <div className="dashboard__content">
            <div type="button" className="dashboard__content--item-g" title ="Haz clic para ver detalles"onClick={this.handleVerVentasTurnosActivosEmpresa}>
              <div className="d-flex">
                <i className="fas fa-cash-register"></i>
                <span className="align-self-center">Ventas de los turnos activos</span> 
              </div>
              <span>
                {this.state.TotalVentas &&
                  "S/ " + this.state.TotalVentas.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
              </span>
            </div>
            {/* <div className="dashboard__content--item-d">
              <div>
              <i className="fas fa-boxes"></i>
                Total de Compras registradas en los turnos activos
              </div>
            </div> */}
            <div type="button" className="dashboard__content--item-d" title="Haz click para ver detalles" onClick={this.handleVerProductosAgotarStock}>
              <div>
              <i className="fas fa-boxes"></i>
               Productos Agotados o Próximos en Agotar Stock
              </div>
              <span>
                {this.state.TotalProductosAgotarStock &&
                  this.state.TotalProductosAgotarStock.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
              </span>
            </div>
            <div className="dashboard__content--item-g" type="button" title="Haz click para ir a Procesar Vales" onClick={this.handleIrProcesarVales}>
              <div>
                <i className="fas fa-hourglass-end"></i>
                Productos Pendientes en Procesar Vales
              </div>
              <span>
                {this.state.TotalProductosVales &&
                  this.state.TotalProductosVales.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
              </span>
            </div>

            <div type="button" className="dashboard__content--item-d" title="Haz click para ver detalles" onClick={this.handleIrProductosMasVendidos} >
              <div>
              <i className="fas fa-barcode"></i>
                Productos más Vendidos
              </div>
              
            </div>

            <div type="button" className="dashboard__content--item-g" title="Haz click para ver detalles" onClick={this.handleReportesStock}>
              <div>
              <i className="fas fa-boxes"></i>
                Reportes de Stocks 
              </div>            
            </div>
            
          </div>
          {/* <div className="dashboard__footer">
            <img src={logo} height="140" width="120"></img>
          </div> */}
        </div>
      </>
    );
  }
}

export default Dashboard;
