import React, { Component } from "react";
import PagosUI from "./PagosUI";
import swal from "sweetalert";
import {
  IGV,
  ICBPER,
  round,
  CONTADO,
  RUC,
  DNI,
  BOLETA,
  FACTURA,
  VALE,
  PAGO_CREDITO,
  CREDITO, 
  QUINCEDIAS,
  TREINTADIAS,
  CUARENTAYCINCODIAS,
  SESENTADIAS,
  NOVENTADIAS,
  CIENTOVEINTEDIAS,
  CIENTOCINCUENTADIAS,
  CIENTOOCHENTADIAS
} from "../../Global";
import jsPDF from "jspdf";
import { Redirect } from "react-router-dom";
import printTicket from "./Ticket";

import "react-moment";
import moment from "moment";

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
      Venta: null,
      DetallesVenta: [],
      Total: 0.0,
      Subtotales: [],
      Gravadas: [],
      Exoneradas: [],
      Inafectas: [],
      ICBPERArray: [],
      TotalGravadas: 0.0,
      TotalExoneradas: 0.0,
      TotalInafectas: 0.0,
      TotalICBPER: 0.0,
      TotalIGV: 0.0,
      IGVs: [],
      TotalPagado: 0.0,
      Observaciones: null,
      Redirect: null,
      TipoModalidadPago: "CONTADO",
      plazosCredito: null,
      IdPlazoCredito: 1
    };

    this.handleTipoPago = this.handleTipoPago.bind(this);
    this.updateMontoPago = this.updateMontoPago.bind(this);
    this.updateReferenciaPago = this.updateReferenciaPago.bind(this);
    this.handleTipoComprobante = this.handleTipoComprobante.bind(this);
    this.handleDescuento = this.handleDescuento.bind(this);
    this.handlePagar = this.handlePagar.bind(this);
    this.getVenta = this.getVenta.bind(this);
    this.getTotales = this.getTotales.bind(this);
    this.setTotalPagado = this.setTotalPagado.bind(this);
    this.getVuelto = this.getVuelto.bind(this);
    this.handleDescuentoOnKeyUp = this.handleDescuentoOnKeyUp.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
    this.handleObservaciones = this.handleObservaciones.bind(this);
    this.setRedirect = this.setRedirect.bind(this);
    this.handlePrintTicket = this.handlePrintTicket.bind(this);
    this.handleFocus = this.handleFocus.bind(this);
    this.getVale = this.getVale.bind(this);
    this.verificarTurno = this.verificarTurno.bind(this);
    this.getPlazosCredito = this.getPlazosCredito.bind(this);
    this.updateFechaPago = this.updateFechaPago.bind(this);
  }

  verificarTurno = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch(`/api/cajas/verificar/Turno`);
      //console.log(response)
      const data = await response.json();
      //console.log(data)
      this.setState({
        loading: false,
        IdTurno: data.Turno ? data.Turno[0][0].IdTurnoCaja : null
      });
      if (this.state.IdTurno === null) {
        this.props.history.push(`/AperturarTurnosMovcaja`);
      }
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
  };

  async componentDidMount() {
    await this.verificarTurno();
    if (this.state.IdTurno !== null) {
      const IdPreventa = this.state.IdPreventa;
      await this.getPreventa(IdPreventa);
      await this.getDetallePreventa(IdPreventa);
      await this.getTotales(this.state.detallePreventa);
      await this.getPlazosCredito();
    }
  }

  async setTotalPagado(Pagos) {
    let pagado = await Pagos.map(pago => {
      if (pago.Monto > 0) {
        return round(pago.Monto, 2);
      } else {
        return 0.0;
      }
    });

    let reducer_pagos = (totalpagos, pagado) => totalpagos + pagado;

    this.setState({
      TotalPagado: round(pagado.reduce(reducer_pagos), 2)
    });
  }

  async getVuelto() {
    if (this.state.TotalPagado > this.state.Total) {
      let vuelto = (await this.state.TotalPagado) - this.state.Total;
      this.setState({
        Vuelto: round(vuelto, 2)
      });
    } else {
      this.setState({
        Vuelto: 0.0
      });
    }
  }

  async getTotales(Items) {
    //ICBPER
    let icbper = await Items.map(item => {
      if (item.IdAfectacionIgv === 19) {
        return item.Cantidad * ICBPER;
      } else {
        return 0.0;
      }
    });

    await this.setState({
      ICBPERArray: icbper
    });

    let reducer_icbper = (totalicbper, icbper) => totalicbper + icbper;

    this.setState({
      TotalICBPER: round(icbper.reduce(reducer_icbper), 2)
    });

    //IGV
    let igv = await Items.map(item => {
      if (item.IdAfectacionIgv <= 8 || item.IdAfectacionIgv === 19) {
        return item.PrecioVenta * item.Cantidad * IGV;
      } else {
        return 0.0;
      }
    });

    await this.setState({
      IGVs: igv
    });

    let reducer_igv = (totaliigv, igv) => totaliigv + igv;

    this.setState({
      TotalIGV: round(igv.reduce(reducer_igv), 2)
    });

    //Gravadas
    let gravadas = await Items.map(item => {
      if (item.IdAfectacionIgv <= 8 || item.IdAfectacionIgv === 19) {
        return item.Cantidad * item.PrecioVenta;
      } else {
        return 0.0;
      }
    });

    this.setState({
      Gravadas: gravadas
    });

    let reducer_gravadas = (totalgravadas, gravadas) =>
      totalgravadas + gravadas;

    this.setState({
      TotalGravadas: round(
        gravadas.reduce(reducer_gravadas) - this.state.TotalIGV,
        2
      )
    });

    //Exoneradas
    let exoneradas = await Items.map(item => {
      if (item.IdAfectacionIgv >= 9 && item.IdAfectacionIgv <= 10) {
        return item.Cantidad * item.PrecioVenta;
      } else {
        return 0.0;
      }
    });

    await this.setState({
      Exoneradas: exoneradas
    });

    let reducer_exoneradas = (totalexoneradas, exoneradas) =>
      totalexoneradas + exoneradas;

    this.setState({
      TotalExoneradas: round(exoneradas.reduce(reducer_exoneradas), 2)
    });

    //Inafectas
    let inafectas = await Items.map(item => {
      if (item.IdAfectacionIgv >= 11 && item.IdAfectacionIgv <= 17) {
        return item.Cantidad * item.PrecioVenta;
      } else {
        return 0.0;
      }
    });

    await this.setState({
      Inafectas: inafectas
    });

    let reducer_inafectas = (totalinafectas, inafectas) =>
      totalinafectas + inafectas;

    this.setState({
      TotalInafectas: round(inafectas.reduce(reducer_inafectas), 2)
    });

    //Total
    const subtotales = await Items.map(item => {
      return item.Cantidad * item.PrecioVenta;
    });

    await this.setState({
      Subtotales: subtotales
    });
    let reducer = (total, subtotales) => total + subtotales;

    this.setState({
      Total: round(subtotales.reduce(reducer) + this.state.TotalICBPER, 2)
    });
  }

  async getPreventa(IdPreventa) {
    try {
      const response = await fetch(
        `/api/gestionPreventas/preventa/${IdPreventa}`
      );
      const preventa = await response.json();
      this.setState({
        preventa: preventa.respuesta[0],
        isLoading: false,
        TipoComprobante:
          preventa.respuesta[0].TipoDocumentoCliente === RUC
            ? 2
            : preventa.respuesta[0].TipoDocumentoCliente === DNI &&
              preventa.respuesta[0].IdTipoDocumentoSunat === FACTURA
            ? BOLETA
            : preventa.respuesta[0].TipoDocumentoCliente === DNI &&
              preventa.respuesta[0].IdTipoDocumentoSunat !== FACTURA
            ? preventa.respuesta[0].IdTipoDocumentoSunat
            : null
      });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getDetallePreventa(IdPreventa) {
    await fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`)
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
          Monto: this.state.Total - this.state.TotalPagado,
          Referencia: null,
          FechaPago: (IdTipoPago === 6) && new Date(new Date().setDate(new Date().getDate() + 15)),
          IdPlazoCredito: (IdTipoPago === 6) && 1 
        }
      ]
    });
  }

  async getPlazosCredito() {
    try {
      const response = await fetch("/api/pagos/plazoscredito");
      const plazosCredito = await response.json();
      this.setState({
        plazosCredito: plazosCredito.respuesta,
        isLoading: false
      });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async updateFechaPago(Index, PlazoCredito) {
    let Pagos = [...this.state.Pagos];

    let diasCredito = 0;
    switch (Number(PlazoCredito)) {
      case QUINCEDIAS:
          diasCredito = 15
        break;
      case TREINTADIAS:
          diasCredito = 30
        break;
      case CUARENTAYCINCODIAS:
          diasCredito = 45
        break;
      case SESENTADIAS:
          diasCredito = 60
        break;
      case NOVENTADIAS:
          diasCredito = 90
        break;
      case CIENTOVEINTEDIAS:
          diasCredito = 120
        break;
      case CIENTOCINCUENTADIAS:
          diasCredito = 150
        break;
      case CIENTOOCHENTADIAS:
          diasCredito = 180
        break;
    }
    const Fecha = new Date()
    Fecha.setDate(Fecha.getDate() + diasCredito)    
    Pagos[Index].FechaPago = await Fecha;  
    Pagos[Index].IdPlazoCredito = PlazoCredito;
    this.setState({
      Pagos: Pagos
    });    
  }

  handleFocus(event) {
    event.target.select();
    this.setTotalPagado(this.state.Pagos);
    this.setState({
      TipoModalidadPago: this.state.Pagos.some(
        ({ IdTipoPago }) => IdTipoPago === PAGO_CREDITO
      )
        ? "CRÉDITO"
        : "CONTADO"
    });
  }

  async updateMontoPago(Index, Monto) {
    let Pagos = [...this.state.Pagos];
    Pagos[Index].Monto = await Monto;
    this.setState({
      Pagos: Pagos
    });
    await this.setTotalPagado(this.state.Pagos);
    await this.getVuelto();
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
  async handleDescuento(e) {
    this.setState({
      Descuento: e.target.value
    });
    await this.getTotales(this.state.detallePreventa);
  }
  async handleObservaciones(e) {
    this.setState({
      Observaciones: e.target.value
    });
  }

  async handleDescuentoOnKeyUp(e) {
    let total = this.state.Total;
    this.setState({
      Total: round(total - e.target.value, 2)
    });
    await this.getVuelto();
  }

  handlePagar(e) {
    e.preventDefault();
    this.setState({
      loading: true,
      error: null
    });
    try {
      if (this.state.TotalPagado < this.state.Total) {
        swal("ERROR", "Monto Pagado menor al Monto a Pagar", "error");
      } else {
        this.registrarVenta();
      }

      this.setState({
        loading: false
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: error
      });
    }
  }
  async registrarVenta() {
    await fetch("/api/ventas/new", {
      method: "POST",
      body: JSON.stringify({
        IdPreventa: this.state.preventa.IdPreventa,
        IdTipoComprobante: this.state.TipoComprobante,
        DescuentoTotal: this.state.Descuento || 0.0,
        Vuelto: this.state.Vuelto || 0.0,
        ModalidadPago: this.state.Pagos.some(
          ({ IdTipoPago }) => IdTipoPago === PAGO_CREDITO
        )
          ? CREDITO
          : CONTADO,
        Observacion: this.state.Observaciones
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(this.setState({ isLoading: false }))
      .then(response => response.json())
      .then(async responseData => {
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

          await Promise.all([
            this.registrarPago(IdRegistroVenta),
            this.state.TipoComprobante !== VALE
              ? (this.getVenta(IdRegistroVenta),
                this.getDetalleVenta(IdRegistroVenta))
              : (this.getVale(IdRegistroVenta),
                this.getDetalleVale(IdRegistroVenta))
          ]);

          //this.props.history.push('/gestionpreventas')
        }
      })
      .catch(error => {
        console.log(error);
        this.setState({ error, isLoading: false });
      });
  }

  async getVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.state.IdRegistroVenta;

    await fetch(`/api/ventas/get/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(
        Venta =>
          this.setState({
            Venta: Venta.respuesta[0],
            isLoading: false
          }),
        swal("¡CORRECTO!", "Venta Registrada", "success")
      )

      .catch(error => this.setState({ error, isLoading: false }));
  }
  async getDetalleVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.state.IdRegistroVenta;

    await fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(DetallesVenta =>
        this.setState({
          DetallesVenta: DetallesVenta.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  async getVale(IdVale) {
    await fetch(`/api/vales/get/${IdVale}`)
      .then(response => response.json())
      .then(
        Venta =>
          this.setState({
            Venta: Venta.respuesta[0],
            isLoading: false
          }),
        swal("¡CORRECTO!", "Venta Registrada", "success")
      )

      .catch(error => this.setState({ error, isLoading: false }));
  }
  async getDetalleVale(IdVale) {
    await fetch(`/api/vales/detalles/${IdVale}`)
      .then(response => response.json())
      .then(DetallesVenta =>
        this.setState({
          DetallesVenta: DetallesVenta.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  registrarPago(IdRegistroVenta) {
    const DetallesPagos = this.state.Pagos.map(pago => {
      return [
        IdRegistroVenta,
        pago.IdTipoPago,
        Number(pago.Monto),
        pago.IdTipoPago === PAGO_CREDITO ? "PENDIENTE" : "PAGADO",
        pago.Referencia,
        moment(pago.FechaPago).format("YYYY-MM-DD")
      ];
    });
    if (this.state.TipoComprobante !== VALE) {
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
    } else {
      fetch("/api/pagos/vale/new", {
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
  }
  async handleSavePDF() {
    let doc = await new jsPDF({});
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);
    doc.text(
      this.state.Venta.TipoComprobante +
        " " +
        this.state.Venta.Serie +
        "-" +
        this.state.Venta.NumeroComprobante,
      90,
      10
    );
    doc.text(this.state.Venta.RazonSocial, 70, 20);
    doc.autoTable({
      body: this.state.DetallesVenta,
      startY: 120,
      columns: [
        { header: "CANTIDAD", dataKey: "Cantidad" },
        { header: "PRODUCTO", dataKey: "NombreProducto" },
        { header: "PRESENTACIÓN", dataKey: "NombrePresentacion" },
        { header: "PRECIO", dataKey: "PrecioVenta" },
        { header: "IMPORTE", dataKey: "Importe" }
      ],
      theme: "plain"
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");

    doc.save(
      this.state.Venta.Serie + "-" + this.state.Venta.NumeroComprobante + ".pdf"
    );
  }

  setRedirect(ruta) {
    this.setState({
      Redirect: ruta
    });
  }

  async handlePrintTicket() {
    printTicket(this.state.DetallesVenta, this.state.Venta);
  }

  render() {
    if (this.state.Redirect) {
      return (
        <Redirect
          to={{
            pathname: this.state.Redirect,
            from: this.props.location
          }}
        />
      );
    }
    return (
      <PagosUI
        {...this.state}
        handleTipoPago={this.handleTipoPago}
        updateMontoPago={this.updateMontoPago}
        updateReferenciaPago={this.updateReferenciaPago}
        handleTipoComprobante={this.handleTipoComprobante}
        handleVuelto={this.handleVuelto}
        handleDescuento={this.handleDescuento}
        handlePagar={this.handlePagar}
        handleDescuentoOnKeyUp={this.handleDescuentoOnKeyUp}
        handleSavePDF={this.handleSavePDF}
        handleObservaciones={this.handleObservaciones}
        setRedirect={this.setRedirect}
        handlePrintTicket={this.handlePrintTicket}
        handleFocus={this.handleFocus}
        updateFechaPago={this.updateFechaPago}
      />
    );
  }
}

export default Pagos;
