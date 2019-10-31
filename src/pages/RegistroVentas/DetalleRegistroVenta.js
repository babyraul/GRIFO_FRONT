import React, { Component } from "react";
import "./styles/Pagos.css";
import jsPDF from "jspdf";

class Style {
  constructor(size, type, lineHeightFactor = 1.15) {
    this.size = size;
    this.type = type;
    this.lineHeightFactor = lineHeightFactor;
  }
}

class Section {
  constructor(
    doc,
    x,
    y,
    width = null,
    height = null,
    margin_left = 0,
    margin_top = margin_left,
    margin_right = margin_left,
    margin_bottom = margin_top
  ) {
    this.doc = doc;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.margin_left = margin_left;
    this.margin_top = margin_top;
    this.margin_right = margin_right;
    this.margin_bottom = margin_bottom;
  }
  write(text, { size, type, lineHeightFactor }) {
    if (text===null) return
    this.doc.setFontSize(size);
    this.doc.setFontType(type);
    this.doc.setLineHeightFactor(lineHeightFactor);
    const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;
    const wrappedText = this.width
      ? this.doc.splitTextToSize(text, this.width)
      : text;
    this.doc.text(wrappedText, this.x, this.y);
    this.y += lineHeight;
  }
}

class DetalleRegistroVenta extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Venta: [],
      isLoading: null,
      error: null,
      Pagos: [],
      DetallesVenta: []
    };
    this.getVenta = this.getVenta.bind(this);
    this.getVentaJSX = this.getVentaJSX.bind(this);
    this.getPagos = this.getPagos.bind(this);
    this.getDetalleVenta = this.getDetalleVenta.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
  }
  componentDidMount() {
    this.getVenta();
    this.getPagos();
    this.getDetalleVenta();
  }

  getVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    fetch(`/api/ventas/get/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(Venta =>
        this.setState({
          Venta: Venta.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getVentaJSX(venta) {
    if (venta) {
      return (
        <div>
          <card key={venta.IdRegistroVenta}>            
            <label className="mr-3"> <h5>Fecha</h5>{this.formatDate(venta.FechaEmision)}</label> 
            <label className="mr-3"> <h5>Cliente RUC </h5>{venta.NroTipoDocumento}</label>  
            <label className="mr-3"> <h5>Cliente Razón Social</h5>{venta.RazonSocial}</label> 
            <label className="mr-3"> <h5>Sucursal</h5>{venta.Sucursal}</label>  
            <label className="mr-3"> <h5>Estado</h5>{venta.Estado}</label>  <br/> <br/>
            <label className="mr-3"> <h5>Comprobante</h5>{venta.TipoComprobante}</label> 
            <label className="mr-3"> <h5>Serie</h5>{venta.Serie}</label>   
            <label className="mr-3"> <h5>Numero</h5>{venta.NumeroComprobante}</label>  
            <label className="mr-3"> <h5>Moneda</h5>{venta.Abreviatura}</label>  
            <label className="mr-3"> <h5>Gravadas</h5>{venta.Gravadas}</label>  
            <label className="mr-3"> <h5>Exoneradas</h5>{venta.Exoneradas}</label>  
            <label className="mr-3"> <h5>Inafectas</h5>{venta.Inafectas}</label>  
            <label className="mr-3"> <h5>IGV</h5>{venta.IGV}</label>  
            <label className="mr-3"> <h5>ICBPER</h5>{venta.ICBPER}</label>  
            <label className="mr-3"> <h5>Total</h5>{venta.Total}</label>  
            <label className="mr-3"> <h5>Descuento</h5>{venta.DescuentoTotal}</label>  
            <label className="mr-3"> <h5>Vuelto</h5>{venta.Vuelto}</label>  
          </card>
        </div>
      );
    }
  }

  getPagosJSX(pagos) {
    if (pagos) {
      return pagos.map(pago => {
        return (
          <div className="items__carrito">
            <card key={pago.IdPago} className="item__carrito">
              <p>{pago.Monto}</p>
              <p>{pago.TipoPago}</p>
              <p>{pago.Referencia}</p>
            </card>
          </div>
        );
      });
    }
  }
  async getPagos() {
    const IdRegistroVenta = this.props.match.params.IdRegistroVenta;
    try {
      const response = await fetch(`/api/pagos/get/${IdRegistroVenta}`);
      const pagos = await response.json();
      this.setState({
        Pagos: pagos.respuesta,
        isLoading: false
      });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  getDetalleVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(DetallesVenta =>
        this.setState({
          DetallesVenta: DetallesVenta.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getDetalleVentaJSX(items) {
    if (items) {
      return items.map(item => {
        return (
          <div className="items__carrito">
            <card key={item.IdDetalleVenta} className="item__carrito">
              <p>{item.Cantidad}</p>
              <p>{item.NombreProducto}</p>
              <p>{item.NombrePresentacion}</p>
              <p>{item.PrecioVenta}</p>
              <p>{item.PrecioVenta * item.Cantidad}</p>
            </card>
          </div>
        );
      });
    }
  }

  formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  }

  loadImage(url) {
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      // img.style.height = "40px";
      // img.style.width = "40px";
      img.src = url;
      console.log(img);
    });
  }

  async handleSavePDF() {
    // chrome://restart
    // --kiosk-printing
    // --disable-print-preview
    //window.print();

    let doc = new jsPDF({});

    let nombreArchivo =
      this.state.Venta.Serie + "-" + this.state.Venta.NumeroComprobante;

    const logoP = this.loadImage("/00000000001.png");
    const logo = await logoP;
    doc.addImage(logo, "JPEG", 20, 10);

    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

    /** Empresa Info**/
    const EmpresaTittleStyle = new Style(10, "bold", 1.5);
    const EmpresaTittleSection = new Section(doc, 145, 40, 60);

    EmpresaTittleSection.write(
      this.state.Venta.Empresa.toUpperCase(),
      EmpresaTittleStyle
    );

    const EmpresaDataStyle = new Style(8, "normal", 1.5);
    const EmpresaDataSection = new Section(doc, 145, 44, 60);

    EmpresaDataSection.write(
      this.state.Venta.Direccion.toUpperCase(),
      EmpresaDataStyle
    );
    EmpresaDataSection.write(
      this.state.Venta.Sucursal.toUpperCase(),
      EmpresaDataStyle
    );
    /** **/

    doc.setFontSize(12);
    doc.setFontType("normal");
    doc.text(this.state.Venta.Ruc, 145, 16);

    doc.setFontSize(12);
    doc.setFontType("bold");
    doc.text(this.state.Venta.TipoComprobante.toUpperCase(), 145, 21);

    doc.setFontType("bold");
    doc.setFontSize(14);
    doc.text(
      this.state.Venta.Serie.toUpperCase() +
        " - " +
        this.state.Venta.NumeroComprobante,
      145,
      26
    );

    /** Cliente */

    const clienteStyle = new Style(8, "normal", 1.5);
    const clienteSection = new Section(doc, 20, 40, 120);


    clienteSection.write(
      `FECHA DE EMISIÓN: ${this.state.Venta.FechaEmision}`,
      clienteStyle
    );
    clienteSection.write(
      `DNI / RUC: ${this.state.Venta.NroTipoDocumento}`,
      clienteStyle
    );
    clienteSection.write(
      `NOMBRE / RAZÓN SOCIAL: ${this.state.Venta.RazonSocial}`,
      clienteStyle
    );
    if(this.state.Venta.ClienteDireccion){
    clienteSection.write(`DIRECCIÓN: ${this.state.Venta.ClienteDireccion}`, clienteStyle);
    }
    /** */

    /** TOTALES**/

    const totalesStyle = new Style(10, "bold");
    const totalesTittleSection = new Section(doc, 125, 255);

    totalesTittleSection.write(`GRAVADAS:`, totalesStyle);
    totalesTittleSection.write(`EXONERADAS:`, totalesStyle);
    totalesTittleSection.write(`INAFECTAS:`, totalesStyle);
    totalesTittleSection.write(`IGV:`, totalesStyle);
    totalesTittleSection.write(`ICBPER:`, totalesStyle);
    totalesTittleSection.write(`DESCUENTO:`, totalesStyle);
    totalesTittleSection.write(`TOTAL:`, totalesStyle);
    totalesTittleSection.write(`VUELTO:`, totalesStyle);

    let gravadas =
      this.state.Venta.Gravadas || this.state.Venta.Gravadas != 0
        ? this.state.Venta.Gravadas
        : "0.00";
    let exoneradas =
      this.state.Venta.Exoneradas || this.state.Venta.Exoneradas != 0
        ? this.state.Venta.Exoneradas
        : "0.00";
    let inafectas =
      this.state.Venta.Inafectas || this.state.Venta.Inafectas != 0
        ? this.state.Venta.Inafectas
        : "0.00";
    let igv =
      this.state.Venta.IGV || this.state.Venta.IGV != 0
        ? this.state.Venta.IGV
        : "0.00";
    let icbper =
      this.state.Venta.ICBPER || this.state.Venta.ICBPER != 0
        ? this.state.Venta.ICBPER
        : "0.00";
    let total =
      this.state.Venta.Total || this.state.Venta.Total != 0
        ? this.state.Venta.Total
        : "0.00";
    let vuelto =
      this.state.Venta.Vuelto || this.state.Venta.Vuelto != 0
        ? this.state.Venta.Vuelto
        : "0.00";
    let descuento = this.state.Venta.DescuentoTotal
      ? this.state.Venta.DescuentoTotal
      : "0.00";

    const totalesMontoSection = new Section(doc, 160, 255);

    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${gravadas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${exoneradas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${inafectas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${igv}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${icbper}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${descuento}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${total}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${this.state.Venta.Simbolo} ${vuelto}`,
      totalesStyle
    );

    /***/

    const ObservacionesStyle = new Style(9, "normal");
    const ObservacionesSection = new Section(doc, 20, 255, 60);

    if (this.state.Venta.Observacion) {
      ObservacionesSection.write(
        `Observaciones: ${this.state.Venta.Observacion}`,
        ObservacionesStyle
      );
    }

    doc.setFontSize(8);
    doc.autoTable({
      body: this.state.DetallesVenta,
      bodyStyles: { fontSize: 7 },
      headStyles: { fontSize: 8 },
      startY: 60,
      columns: [
        { header: "ITEM", dataKey: "Indice" },
        { header: "CÓDIGO", dataKey: "Codigo" },
        { header: "PRODUCTO", dataKey: "NombreProducto" },
        { header: "PRESENTACIÓN", dataKey: "NombrePresentacion" },
        { header: "CANTIDAD", dataKey: "Cantidad" },
        { header: "MEDIDA", dataKey: "Unidad" },
        { header: "PRECIO", dataKey: "PrecioVenta" },
        { header: "IMPORTE", dataKey: "Importe" }
      ],
      theme: "plain"
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 16, pageHeight - 7, "right");

    //window.open(doc.output('bloburl'), '_blank')
    //doc.output('dataurlnewwindow');

    // window.open(doc.output('datauristring'));

    //doc.output('dataurlnewwindow');
    //window.open(doc.output('bloburl'), '_blank');
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");

    doc.save(nombreArchivo + ".pdf");
  }

  render() {
    return (
      <div className="detalles__venta">
        <div className="opciones__venta">
          <button
            className="btn btn-outline-success ml-1 mr-1"
            onClick={this.handleSavePDF}
          >
            {<i className="fas fa-print"></i>}
          </button>
        </div>

        <div class="accordion" id="accordionExample">
          <div class="card">
            <div class="card-header" id="headingOne">
              <h2 class="mb-0">
                <button
                  class="btn btn-link"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  Detalle de Venta
                </button>
              </h2>
            </div>

            <div
              id="collapseOne"
              class="collapse show"
              aria-labelledby="headingOne"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>{this.getVentaJSX(this.state.Venta)}</div>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header" id="headingTwo">
              <h2 class="mb-0">
                <button
                  class="btn btn-link collapsed"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Pagos
                </button>
              </h2>
            </div>
            <div
              id="collapseTwo"
              class="collapse"
              aria-labelledby="headingTwo"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>
                  <div className="">
                    <div id="carrito" className="">
                      <card className="titulo__item__carrito">
                        <p>Monto</p>
                        <p>TipoPago</p>
                        <p>Referencia</p>
                      </card>
                      {this.getPagosJSX(this.state.Pagos)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header" id="headingThree">
              <h2 class="mb-0">
                <button
                  class="btn btn-link collapsed"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Productos
                </button>
              </h2>
            </div>
            <div
              id="collapseThree"
              class="collapse"
              aria-labelledby="headingThree"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>
                  <div className="">
                    <div id="carrito" className="">
                      <card className="titulo__item__carrito">
                        <p>Cantidad</p>
                        <p>Producto</p>
                        <p>Presentacion</p>
                        <p>Precio</p>
                        <p>Importe</p>
                      </card>
                      {this.getDetalleVentaJSX(this.state.DetallesVenta)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default DetalleRegistroVenta;
