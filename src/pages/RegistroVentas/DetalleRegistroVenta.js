import React, { Component } from "react";
import "./styles/Pagos.css";
import jsPDF from "jspdf";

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
    return new Promise((resolve) => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = 'anonymous';     
      img.src = url;
      console.log(img)
    })
  }

  async handleSavePDF() {
    // chrome://restart
    // --kiosk-printing
    // --disable-print-preview
    //window.print();


    let doc = new jsPDF({
    });

    const logoP = this.loadImage('http://localhost:3001/00000000001.png')
    const logo = await logoP
    doc.addImage(logo, 'JPEG', 50, 50);
    
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);

    doc.setFontSize(10);
    doc.setFontType("bold");
    doc.text(this.state.Venta.Empresa.toUpperCase(), 60, 14);

    doc.setFontSize(7);
    doc.setFontType("normal");
    doc.text(this.state.Venta.Direccion.toUpperCase(), 60, 18);

    doc.setFontSize(7);
    doc.setFontType("normal");
    doc.text(this.state.Venta.Sucursal.toUpperCase(), 60, 22);

    doc.setFontSize(12);
    doc.setFontType("bold");
    doc.text(this.state.Venta.Ruc, 152, 11);

    
    doc.setFontSize(12);
    doc.setFontType("bold");
    doc.text(this.state.Venta.TipoComprobante.toUpperCase(), 145, 16);
    
    doc.setFontType("bold") 
    doc.setFontSize(14);
    doc.text(this.state.Venta.Serie.toUpperCase() + '-' + this.state.Venta.NumeroComprobante, 149, 21);

    
    doc.setFontSize(8);
    doc.setFontType("normal");
    doc.text( `DNI / RUC: ${this.state.Venta.NroTipoDocumento}`, 20,32);

    doc.setFontSize(8);
    doc.setFontType("normal");
    doc.text( `NOMBRE / RAZÓN SOCIAL: ${this.state.Venta.RazonSocial}`, 20,36);

    doc.setFontSize(10);
    doc.text( `Total: ${this.state.Venta.Total}`, pageWidth - 12, pageHeight - 18, "right");
   
    // doc.text(this.state.Venta.Serie + '-' + this.state.Venta.NumeroComprobante, 90, 10);
    // // doc.text(this.state.RazonSocial, 70, 10);
    doc.autoTable({
      body: this.state.DetallesVenta,
      startY: 60,
      columns:[
        {header: 'CANTIDAD', dataKey: 'Cantidad'},
        {header: 'PRODUCTO', dataKey: 'NombreProducto'},
        {header: 'PRESENTACIÓN', dataKey: 'NombrePresentacion'},
        {header: 'PRECIO', dataKey: 'PrecioVenta'},
        {header: 'IMPORTE', dataKey: 'Importe'}
      ],
      theme: 'plain'
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
   
    
    
        
     //window.open(doc.output('bloburl'), '_blank')
     //doc.output('dataurlnewwindow');

   // window.open(doc.output('datauristring'));
    
   
   
   //doc.output('dataurlnewwindow');
   //window.open(doc.output('bloburl'), '_blank');
   doc.autoPrint();
   window.open(doc.output('bloburl'), '_blank')
   
   doc.save(this.state.Venta.Serie + '-' + this.state.Venta.NumeroComprobante + '.pdf');
  
   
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
