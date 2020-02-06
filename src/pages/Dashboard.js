import React, { Component } from "react";
import logo from "../componentes/images/mifacturaperu.png";
import "./styles/Dashboard.css";

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      TotalVentas: null
    };

    this.getTotalVentasTurnoSucursal = this.getTotalVentasTurnoSucursal.bind(
      this
    );
    this.getTotalProductosValesEmpresa = this.getTotalProductosValesEmpresa.bind(
      this
    );
  }

  componentDidMount() {
    this.getTotalVentasTurnoSucursal();
    this.getTotalProductosValesEmpresa();
  }

  async getTotalVentasTurnoSucursal() {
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
      const Totalproductosvales = await response.json();
      this.setState({
        Totalproductosvales: Totalproductosvales.respuesta[0].Total,
        isLoading: false
      });
      return Totalproductosvales;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  render() {
    return (
      <>
        <div className="dashboard">
          <div className="dashboard__content">
            <div className="dashboard__content--item-g">
              <div>
                <i className="fas fa-cash-register"></i>
                Total de Ventas registradas en la Sucursal de los turnos activos
              </div>
              <span>
                {this.state.TotalVentas && this.state.TotalVentas.toLocaleString("en", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })
                }
              </span>
            </div>
            {/* <div className="dashboard__content--item-d">
              <div>
                Total de Compras registradas en Sucursal de los turnos activos
              </div>
            </div> */}
            <div className="dashboard__content--item-g">
              <div>
              <i className="fas fa-hourglass-end"></i>
                Total Productos Pendientes por Procesar Vales en la Empresa
                </div>
              <span>
                {this.state.Totalproductosvales && this.state.Totalproductosvales.toLocaleString("en", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })
                }
              </span>
            </div>
            <div className="dashboard__content--item-d">
              <div>Total de Productos Próximos en agotar Stock</div>
            </div>
          </div>
          <div className="dashboard__footer">
            <img src={logo} height="160" width="140"></img>
          </div>
        </div>
      </>
    );
  }
}

export default Dashboard;
