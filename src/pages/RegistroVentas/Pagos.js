import React, { Component } from "react";
import PagosUI from "./PagosUI";
import swal from "sweetalert";

class Pagos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preventa: {},
      detallePreventa: [],
      IdPreventa: this.props.match.params.IdPreventa,
      Pagos: [],
      TipoComprobante: null,
      Descuento: null,
      Vuelto: null,
      IdRegistroVenta: null,
      Venta: {}
    };

    this.handleTipoPago = this.handleTipoPago.bind(this);
    this.updateMontoPago = this.updateMontoPago.bind(this);
    this.updateReferenciaPago = this.updateReferenciaPago.bind(this);
    this.handleTipoComprobante = this.handleTipoComprobante.bind(this);
    this.handleDescuento = this.handleDescuento.bind(this);
    this.handleVuelto = this.handleVuelto.bind(this);
    this.handlePagar = this.handlePagar.bind(this);
    this.getVenta = this.getVenta.bind(this);
  }

  componentDidMount() {
    const IdPreventa = this.state.IdPreventa;
    this.getPreventa(IdPreventa);
    this.getDetallePreventa(IdPreventa);
  }

  async getPreventa(IdPreventa) {
    await fetch(`/api/gestionPreventas/preventa/${IdPreventa}`)
      .then(response => response.json())
      .then(preventa =>
        this.setState({
          preventa: preventa.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
    if (this.state.preventa.IdTipoDocumentoSunat) {
      await this.setState({
        TipoComprobante: this.state.preventa.IdTipoDocumentoSunat
      });
    }
  }

  getDetallePreventa(IdPreventa) {
    fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`)
      .then(response => response.json())
      .then(detallePreventa =>
        this.setState({
          detallePreventa: detallePreventa.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  handleTipoPago(IdTipoPago) {
    return () => this.addDetallePago(IdTipoPago);
  }

  addDetallePago(IdTipoPago) {
    this.setState({
      Pagos: [
        ...this.state.Pagos,
        {
          IdTipoPago,
          Monto: null,
          Referencia: null
        }
      ]
    });
  }

  updateMontoPago(Index, Monto) {
    let Pagos = [...this.state.Pagos];
    Pagos[Index].Monto = Monto;
    this.setState({
      Pagos: Pagos
    });
  }
  updateReferenciaPago(Index, Referencia) {
    let Pagos = [...this.state.Pagos];
    Pagos[Index].Referencia = Referencia;
    this.setState({
      Pagos: Pagos
    });
  }

  handleTipoComprobante(TipoComprobante) {
    this.setState({
      TipoComprobante: TipoComprobante
    });
  }
  handleDescuento(e) {
    this.setState({
      Descuento: e.target.value
    });
  }

  handleVuelto() {}

  handlePagar = async e => {
    e.preventDefault();
    this.setState({
      loading: true,
      error: null
    });
    try {
      await this.registrarVenta();
      this.setState({
        loading: false
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: error
      });
    }
  };
  registrarVenta() {
    fetch("/api/ventas/new", {
      method: "POST",
      body: JSON.stringify({
        IdPreventa: this.state.preventa.IdPreventa,
        IdTipoComprobante: this.state.TipoComprobante,
        DescuentoTotal: this.state.Descuento,
        Vuelto: this.state.Vuelto
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(this.setState({ isLoading: false }))
      .then(response => response.json())
      .then(responseData => {
        const [[table_data], [header]] = responseData;
        let error = false;
        if (header._estado) error = header._estado;
        else if (header._estadoRegistroVentas !== true)
          error = header._estadoRegistroVentas;
        if (error) {
          swal("ERROR", error, "error");
        } else {
          const [{ IdRegistroVenta }] = table_data;
          this.setState({ IdRegistroVenta: IdRegistroVenta });
          this.registrarPago(IdRegistroVenta);
          this.getVenta(IdRegistroVenta);
        }
      })
      .catch(error => {
        console.log(error);
        this.setState({ error, isLoading: false });
      });
  }

  getVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.state.IdRegistroVenta;

    fetch(`/api/ventas/get/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(Venta =>
        this.setState({
          Venta: Venta.respuesta[0],
          isLoading: false
        })
      );
    alert(this.state.Venta).catch(error =>
      this.setState({ error, isLoading: false })
    );
  }
  registrarPago(IdRegistroVenta) {
    const DetallesPagos = this.state.Pagos.map(pago => {
      return [
        IdRegistroVenta,
        pago.IdTipoPago,
        Number(pago.Monto),
        "PAGADO",
        pago.Referencia
      ];
    });

    fetch("/api/pagos/new", {
      method: "POST",
      body: JSON.stringify({
        DetallesPagos
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(this.setState({ isLoading: false }))
      .then(response => response.json())
      .then(responseData => {
        const [[table_data], [header]] = responseData;
        let error = false;
        if (header._estado) error = header._estado;
        else if (header._estadoRegistroVentas !== true)
          error = header._estadoRegistroVentas;
        if (error) {
          swal("ERROR", error, "error");
        }
      })
      .catch(error => {
        console.log(error);
        this.setState({ error, isLoading: false });
      });
  }
  render() {
    return (
      <div>
        <PagosUI
          {...this.state}
          handleTipoPago={this.handleTipoPago}
          updateMontoPago={this.updateMontoPago}
          updateReferenciaPago={this.updateReferenciaPago}
          handleTipoComprobante={this.handleTipoComprobante}
          handleVuelto={this.handleVuelto}
          handleDescuento={this.handleDescuento}
          handlePagar={this.handlePagar}
        />
      </div>
    );
  }
}

export default Pagos;
