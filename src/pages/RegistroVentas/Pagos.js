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
  CIENTOOCHENTADIAS,
  IVAP
} from "../../Global";
import jsPDF from "jspdf";
import { Redirect } from "react-router-dom";
import printTicket from "./Ticket";

import "react-moment";
import moment from "moment";
import calcularVenta from "../../helpers/calcularVenta";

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
      PlazoCredito: 1,
      Gratuitas: 0.0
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
    this.handleSavePDF = this.handleSavePDF.bind(this);
    this.handleObservaciones = this.handleObservaciones.bind(this);
    this.setRedirect = this.setRedirect.bind(this);
    this.handlePrintTicket = this.handlePrintTicket.bind(this);
    this.handleFocus = this.handleFocus.bind(this);
    this.getVale = this.getVale.bind(this);
    this.verificarTurno = this.verificarTurno.bind(this);
    //this.getPlazosCredito = this.getPlazosCredito.bind(this);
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
      //await this.getPlazosCredito();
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
      let vuelto = this.state.TotalPagado - this.state.Total;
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
    let TotalICBPER = 0;
    let TotalImporteGravadas = 0;
    let TotalExoneradas = 0;
    let TotalInafectas = 0;
    let TotalGratuitas = 0;

    Items.forEach(item => {
      if (item.IdAfectacionIgv === 19) TotalICBPER += item.Cantidad * ICBPER;

      if (item.IdGrupoClasificacionIgv === 1 && item.Gratuito === 0)
        TotalImporteGravadas += item.PrecioVenta * item.Cantidad;

      if (item.IdGrupoClasificacionIgv === 1 && item.Gratuito === 1)
        TotalGratuitas += (item.PrecioVenta * item.Cantidad) / (1 + IGV);

      if (item.IdGrupoClasificacionIgv === 2 && item.Gratuito === 1)
        TotalGratuitas += item.PrecioVenta * item.Cantidad;

      if (item.IdGrupoClasificacionIgv === 3 && item.Gratuito === 1)
        TotalGratuitas += item.PrecioVenta * item.Cantidad;

      if (item.IdGrupoClasificacionIgv === 2 && item.Gratuito === 0)
        TotalExoneradas += item.Cantidad * item.PrecioVenta;

      if (item.IdGrupoClasificacionIgv === 3 && item.Gratuito === 0)
        TotalInafectas += item.Cantidad * item.PrecioVenta;
    });

    let TotalGravadas = TotalImporteGravadas / (1 + IGV);
    let TotalIGV = TotalImporteGravadas - TotalGravadas;

    const subtotales =
      TotalICBPER + TotalIGV + TotalGravadas + TotalExoneradas + TotalInafectas;

    const Total = round(subtotales - Number(this.state.Descuento), 2);

    let TotalDescuentoPorcentaje = 0;

    if (this.state.Descuento > 0) {
      TotalDescuentoPorcentaje =
        this.state.Descuento /
        (TotalIGV + TotalGravadas + TotalExoneradas + TotalInafectas);
      TotalGravadas = TotalGravadas / (1 + TotalDescuentoPorcentaje);
      TotalInafectas = TotalInafectas / (1 + TotalDescuentoPorcentaje);
      TotalExoneradas = TotalExoneradas / (1 + TotalDescuentoPorcentaje);
      TotalIGV = TotalIGV / (1 + TotalDescuentoPorcentaje);
    }

    this.setState({
      Total: Total,
      Subtotales: subtotales,
      TotalInafectas: TotalInafectas,
      TotalExoneradas: TotalExoneradas,
      TotalGravadas: TotalGravadas,
      TotalIGV: TotalIGV,
      TotalICBPER: TotalICBPER,
      Gratuitas: TotalGratuitas
    });

    return;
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
          FechaPago:
            IdTipoPago === PAGO_CREDITO
              ? new Date(new Date().setDate(new Date().getDate()))
              : new Date(new Date().setDate(new Date().getDate())),
          PlazoCredito: IdTipoPago === PAGO_CREDITO && 1
        }
      ]
    });
  }

  // async getPlazosCredito() {
  //   try {
  //     const response = await fetch("/api/pagos/plazoscredito");
  //     const plazosCredito = await response.json();
  //     this.setState({
  //       plazosCredito: plazosCredito.respuesta,
  //       isLoading: false
  //     });
  //   } catch (error) {
  //     this.setState({ error, isLoading: false });
  //   }
  // }

  async updateFechaPago(Index, PlazoCredito) {
    let Pagos = [...this.state.Pagos];

    const Fecha = new Date();
    Fecha.setDate(Fecha.getDate() + Number(PlazoCredito));
    Pagos[Index].FechaPago = await Fecha;
    Pagos[Index].PlazoCredito = Number(PlazoCredito);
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
    await this.getVuelto();
  }

  async handleObservaciones(e) {
    this.setState({
      Observaciones: e.target.value
    });
  }

  // async getTributosPorProducto(IdProducto) {    
  //     try {
  //       const response = await fetch(
  //         `/api/productos/tributos/${IdProducto}`
  //       );
  //       const TributosPorProducto = await response.json();
  //       console.log(TributosPorProducto.respuesta)
  //       return TributosPorProducto.respuesta;

  //     } catch (error) {
  //       this.setState({ error, isLoading: false });
  //     }    
  // }

  async calcularVenta() {
    const Descuento = this.state.Descuento;
    const TasaIGV = this.state.preventa.TasaIGV;
    const TasaICBPER = this.state.preventa.TasaICBPER;
    const TasaIVAP = IVAP;

    let datosParaCalculo = {
      Descuento,
      TasaIGV,
      TasaICBPER,
      TasaIVAP,
      Items: this.state.detallePreventa.map(detalle => {
        
        return{
            ValorUnitario: detalle.ValorUnitario,
            Cantidad: detalle.Cantidad,
            Descuento: detalle.Descuento, 
            Tributos: JSON.parse(detalle.Tributos),
            TasaISC: detalle.TasaIsc,
            IdStock: detalle.IdStock,
            PrecioReferencial: detalle.PrecioReferencial,
            IdAfectacionIgv: detalle.IdAfectacionIgv,
            IdPresentacion: detalle.IdPresentacion,
            TipoCambio: detalle.TipoCambio
        }
      
      })
    };

    //console.log(datosParaCalculo)

    const venta = calcularVenta(datosParaCalculo)
    
    console.log(venta)
    return venta;
  }

  async handlePagar(e) {
    e.preventDefault();
    this.setState({
      loading: true,
      error: null
    });
    try {
      if (this.state.TotalPagado < this.state.Total) {
        swal("ERROR", "Monto Pagado menor al Monto a Pagar", "error");
      } else {
        
        const ventacalculada = await this.calcularVenta()
        
        this.registrarVenta(ventacalculada);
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
  async registrarVenta(ventaCalculada) {
    await fetch("/api/ventas/new", {
      method: "POST",
      body: JSON.stringify({
        IdCliente: this.state.preventa.IdCliente,
        IdTipoOperacion: this.state.preventa.IdPreventa,
        TipoTabla: 'Preventas',
        Estado: this.state.preventa.Estado,
        IdModalidadPago: this.state.Pagos.some(
          ({ IdTipoPago }) => IdTipoPago === PAGO_CREDITO
        )
          ? CREDITO
          : CONTADO,
        IdTipoComprobante: this.state.TipoComprobante,
        IdMoneda: this.state.preventa.IdMoneda,
        TipoCambio: this.state.preventa.TipoCambio,
        TasaIGV: this.state.preventa.TasaIGV,
        TasaICBPER: this.state.preventa.TasaICBPER,
        DescuentoTotal: ventaCalculada.Descuento,
        Gravadas: ventaCalculada.Gravadas,
        Exoneradas: ventaCalculada.Exoneradas,
        Inafectas: ventaCalculada.Inafectas,
        ICBPER: ventaCalculada.ICBPER,
        Exportacion: 0.0,
        Total: ventaCalculada.Total,
        Vuelto: this.state.Vuelto || 0.0,  
        Observacion: this.state.Observaciones,
        IGV: ventaCalculada.IGV, 
        ISC: ventaCalculada.ISC,
        Gratuitas: 0.0,
        PorcentajeDescuento: ventaCalculada.PorcentajeDescuento,
        IVAP: ventaCalculada.IVAP,
        TasaIVAP: ventaCalculada.TasaIVAP,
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
                this.saveDetalleVenta(ventaCalculada, IdRegistroVenta),
                this.getDetalleVenta(IdRegistroVenta))
              : (this.getVale(IdRegistroVenta),
                this.saveDetalleVale(ventaCalculada, IdRegistroVenta),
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

  async saveDetalleVenta(detallesCalculados, IdRegistroVenta) {
       
    const Items = detallesCalculados.Items.map(tributo => {
      return [
        IdRegistroVenta,
        tributo.IdStock,
        tributo.Cantidad,
        tributo.PrecioReferencial,
        tributo.PrecioVenta,
        tributo.IdAfectacionIgv,
        tributo.IdPresentacion,
        tributo.Total,
        tributo.Descuento,
        tributo.TipoCambio,
        tributo.ISC,
        tributo.IGV,
        tributo.ICBPER,
        tributo.IVAP,
        tributo.TasaISC,
        tributo.ValorUnitario
      ];
    });

  console.log(Items)

    try {
      const response = await fetch(`/api/ventas/detalles/new`, {
        method: "POST",
        body: JSON.stringify({
          Items
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      });
      const respuesta = await response.json();
      this.setState({
        respuestaDetallesVenta: respuesta.respuesta,
        isLoading: false
      });
      return respuesta;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }


  async saveDetalleVale(detallesCalculados, IdVale) {
       
    const Items = detallesCalculados.Items.map(tributo => {
      return [
        IdVale,
        tributo.IdStock,
        tributo.Cantidad,
        tributo.PrecioReferencial,
        tributo.PrecioVenta,
        tributo.IdAfectacionIgv,
        tributo.IdPresentacion,
        tributo.Total,
        tributo.Descuento,
        tributo.TipoCambio,
        tributo.ISC,
        tributo.IGV,
        tributo.ICBPER,
        tributo.IVAP,
        tributo.TasaISC,
        tributo.ValorUnitario
      ];
    });

  console.log(Items)

    try {
      const response = await fetch(`/api/ventas/detalles/vales/new`, {
        method: "POST",
        body: JSON.stringify({
          Items
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      });
      const respuesta = await response.json();
      this.setState({
        respuestaDetallesVenta: respuesta.respuesta,
        isLoading: false
      });
      return respuesta;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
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
        pago.FechaPago && moment(pago.FechaPago).format("YYYY-MM-DD")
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
