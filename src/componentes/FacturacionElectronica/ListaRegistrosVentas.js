import moment from 'moment';
import React, { Component } from "react";
import ReactDOM from 'react-dom';
import RegistrosVentasUI from "./ListaRegistrosVentasUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import jsPDF from "jspdf";
import swal from "sweetalert";
import printA4, {crearDocPDF} from "../../helpers/A4";
import {loadLogoByRUC, enviaremail} from "../../helpers/funcionesGlobales";
import printTicket from '../../pages/RegistroVentas/Ticket';

class RegistrosVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ventas: [],
      IdRegistroVentas: null,
      ValidarImpresion: null,
      ple: null,
      Mes: null,
      Year: null,
      Ruc: null,
      reportePLE: null,
      xmlresponse: null,
      objCE: null,
      xml: null,
      Venta: [],
      DetallesVenta: [],
      dataSucursales: [],
      IdSucursal: 0,
      FiltrarSucursal: false,

      mostrarBotonesImpresion: false,
      fechaBusqueda: null
    };
    // this.getVentas = this.getVentas.bind(this);
    this.handleVerVenta = this.handleVerVenta.bind(this);
    this.handleSavePDFList = this.handleSavePDFList.bind(this);
    this.handleDescargarPDF = this.handleDescargarPDF.bind(this);
    this.exportTxtPLE = this.exportTxtPLE.bind(this);
    this.getRUC = this.getRUC.bind(this);
    this.downloadPLE = this.downloadPLE.bind(this);
    // this.handleMonthPickerChange = this.handleMonthPickerChange.bind(this);
    this.handleEnviarVenta = this.handleEnviarVenta.bind(this);
    this.handleEnviarAnulacion = this.handleEnviarAnulacion.bind(this);
    this.handleEnviarCorreo = this.handleEnviarCorreo.bind(this);
    this.TraerSucursales = this.TraerSucursales.bind(this);
    this.traerFechaBase = this.traerFechaBase.bind(this);
    this.RestarMontoComoMovimientoSalida = this.RestarMontoComoMovimientoSalida.bind(this);
    // this.consultarConfiguracioImprimeA4 = this.consultarConfiguracioImprimeA4.bind(this); //Analizar si es posible ponerlo global y en cada impresion revisar
  }
  componentDidMount() {
    //debugger
    const Fecha = new Date();
    this.traerFechaBase()

    this.setState({
      Mes: Fecha.getMonth(),
      Year: Fecha.getFullYear()
    });
    this.DatosUser();
    this.getRUC();
    // this.consultarConfiguracioImprimeA4();
    // this.ValidarRol();

  }

  // consultarConfiguracioImprimeA4 = async() => {
  //   this.setState({ loading: true, error: null });
  //   try {
  //     const response = await fetch(`/api/ventas/revisar/ImprimirA4`);
  //     const ImprimirA4 = await response.json();
  //     console.log(ImprimirA4.ImprimirA4[0].Estado)
  //     this.setState({
  //       ValidarImpresion: ImprimirA4.ImprimirA4[0].Estado
  //     })
  //   } catch (error) {
  //     this.setState({ loading: false, error: error });
  //   }
  // }
traerFechaBase = async() => {
    try {
      const response = await fetch(`/api/ventas/traerFecha/Base`);
      const fechaBusqueda = await response.json();
      console.log("fechaBusquedaDB: ", fechaBusqueda.respuesta[0].fechaBusqueda)
      debugger
      this.setState({
        fechaBusqueda: fechaBusqueda.respuesta[0].fechaBusqueda
      })
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
}
  RestarMontoComoMovimientoSalida = async(objAnular) => {
        //Aqui se va agregar el movimiento en base al turno
        try{
            const res = await fetch(`/api/cajas/addMov/anulacionMov`,{
                method:'POST',
                body: JSON.stringify({
                    //IdTurno: this.state.IdTurno,
                    IdRegistroVenta: objAnular.cabecera.IdRegistroVenta,
                    // TipoMovimiento:"Salida",

                    // Monto:this.state.Monto,
                    // Saldo:parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto),
                    // MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto),
                    Observacion: "Anulación del comprobante: " + objAnular.items[0].Serie + " - " + objAnular.items[0].NroComprobante           
                }),
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                }
            })        
            //console.log(res.json())    
        }
        catch (err) {console.log(err)}
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  async DatosUser() {
    try {
      // debugger
      const response = await fetch(`/api/configFactElectronica/User`);
      const data = await response.json();      
      console.log(data.objuser)
      this.setState({
        IdSucursal: data.objuser.IdSucursal
      })

      await this.ValidarRol()
    } catch (error) {
      console.error(error.message)
    }
  }
  async ValidarRol() {
    //debugger
    try {
      const response = await fetch(`/api/configFactElectronica/ChangeSucursal`);
      const data = await response.json();
      console.log(data)
      this.setState({
          FiltrarSucursal: true
      })
    }catch(error){
      this.setState({
          FiltrarSucursal: false
      })
    }
    await this.TraerSucursales();

  }
  // async getVentas(Mes, Year, IdSucursal) {

  //   await fetch(`/api/ventas/listaCE/${Mes + 1}/${Year}/${IdSucursal}`)
  //     .then(response => response.json())
  //     .then(ventas => {
  //       // console.log(ventas.respuesta.length) // ver si son con corchetes [] o no
  //       this.setState({ 
  //         ventas: ventas.respuesta, 
  //         isLoading: false ,
  //         mostrarBotonesImpresion: ventas.respuesta.length > 0 ? true : false //verificar si basta con esto o tengo que meter una condicional con null
  //       })
  //     }
  //     )
  //     .catch(error => this.setState({ error, isLoading: false }));
  // }

  async getVentas2(fechaBusqueda, IdSucursal) {

    await fetch(`/api/ventas/listaCE2/${fechaBusqueda}/${IdSucursal}`)
      .then(response => response.json())
      .then(async ventas => {
        // console.log(ventas.respuesta.length) // ver si son con corchetes [] o no
        this.setState({ 
          ventas: ventas.respuesta, 
          isLoading: false ,
          mostrarBotonesImpresion: ventas.respuesta.length > 0 ? true : false //verificar si basta con esto o tengo que meter una condicional con null
        })
        await this.getReportePLE2(fechaBusqueda);
      }
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  async getPLE(Mes, Year) {
    try {
      const response = await fetch(`/api/ventas/ple/${Mes}/${Year}`);
      const ple = await response.json();
      this.setState({ ple: ple.respuesta, isLoading: false });
      return ple;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  // async getReportePLE(Mes, Year) {
  //   try {
  //     const response = await fetch(
  //       `/api/ventas/ple/reporte/${Mes + 1}/${Year}`
  //     );
  //     const reportePLE = await response.json();
  //     this.setState({ reportePLE: reportePLE.respuesta, isLoading: false });
  //     return reportePLE;
  //   } catch (error) {
  //     this.setState({ error, isLoading: false });
  //   }
  // }

  async getReportePLE2(fechaBusqueda) {
    try {
      const response = await fetch(
        `/api/ventas/ple2/reporte2/${fechaBusqueda}`
      );
      const reportePLE = await response.json();
      this.setState({ reportePLE: reportePLE.respuesta, isLoading: false });
      console.log("aaaaaaa",reportePLE)
      return reportePLE;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getRUC() {
    try {
      const response = await fetch(`/api/ventas/ruc`);
      const Ruc = await response.json();
      this.setState({ Ruc: Ruc.respuesta[0].Ruc, isLoading: false });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  downloadPLE(filename, text) {
    var element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(text)
    );
    element.setAttribute("download", filename);

    element.style.display = "none";
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
  }

  async exportTxtPLE() {
    const Mes = this.state.Mes + 1;
    const Year = this.state.Year;

    const ple = await this.getPLE(Mes, Year);

    if (ple.respuesta.length > 0) {
      const pleFixed = ple.respuesta.map(ple => ple.PLE).join("\n");

      /** CREANDO EL NOMBRE DEL ARCHIVO CON LA NOMENCLATURA EXIGIDA EN LA SUNAT **************/
      /** DOCUMENTACIÓN SE ENCUENTRA EN PAGINA DE SUNAT: NOMENCLATURA DE LIBROS ELECTRÓNICOS**/

      const IDFIJO = "LE";
      const RUC = this.state.Ruc;
      const YEAR = this.state.Year;
      let MES = (this.state.Mes + 1).toString();
      MES = MES.padStart(2, "0");
      console.log(MES);
      const DIA = "00";
      const IDLIBRO = "140100";
      const CODOPORTUNIDAD = "00";
      const IDOPERACIONES = 1;
      const IDCONTENIDO = 1;
      const MONEDA = 1;
      const IDPLEFIJO = 1;

      const nomenclaturaPLE =
        IDFIJO +
        RUC +
        YEAR +
        MES +
        DIA +
        IDLIBRO +
        CODOPORTUNIDAD +
        IDOPERACIONES +
        IDCONTENIDO +
        MONEDA +
        IDPLEFIJO;

      this.downloadPLE(nomenclaturaPLE, pleFixed);
    } else {
      swal(
        "ERROR",
        "NO EXISTE REGISTRO DE VENTAS EN LA FECHA SELECCIONADA",
        "error"
      );
    }
  }
  // async handleMonthPickerChange(maskedValue, selectedYear, selectedMonth) {
  //   this.setState({
  //     Year: selectedYear,
  //     Mes: selectedMonth,
  //     ventas: [],
  //     mostrarBotonesImpresion: false
  //   });
  //   await this.getReportePLE(selectedMonth, selectedYear);
  //   await this.getVentas(selectedMonth, selectedYear, this.state.IdSucursal);
  // }

  handlefechaBusquedaChange = async(e) => {
   
    let fechaBusqueda = e.target.value 
    console.log(fechaBusqueda)
    this.setState({
      fechaBusqueda: fechaBusqueda,
      ventas: [],
      mostrarBotonesImpresion: false
  });
  await this.getReportePLE2(fechaBusqueda);
  await this.getVentas2(fechaBusqueda, this.state.IdSucursal);
  }

  handleVerVenta(IdRegistroVentas) {
    return () => {
      this.props.history.push(`/detalleregistroventas/${IdRegistroVentas}`);
    };
  }

  handleEnviarVenta(IdRegistroVentas) {
    return async () => {
      await this.sendxml(IdRegistroVentas);
      // await this.getVentas(this.state.Mes,this.state.Year, this.state.IdSucursal);
      await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);
    };
  }

  handleDescargarXML(nameFile) {
    this.setState({
      xml: nameFile,
    });
  }

  // downloadxml(nameFile){
  //   return `<a href="http://localhost:5000/api/facturador/descargas/xml/${nameFile}">Visit W3Schools</a>`;
  // }
  async sendxml(IdRegistroVentas) {
    try {
      // console.log("Before1");

      const response = await fetch(`/api/configFactElectronica/ce/${IdRegistroVentas}`);
      // console.log("Before2");
      const rpta = await response.json();
      // this.setState({ xmlresponse: rpta.respuesta, isLoading: false });
      // console.log("Respuesta: ", xmlresponse.respuesta);
      // console.log(xmlresponse);
      // debugger
      // return xmlresponse;
      if(!rpta.success){
        swal({
          title: 'Error de Envío ',
          text: `El Comprobante Electrónico no fué enviado al Operador`,
          icon:'warning'
        })
      }else{
        swal({
          title: 'Envío Satisfactorio...! ',
          text: `El Comprobante fué enviado al Operador verifique el Código de Respuesta`,
          icon:'success'
        })
      }

    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  // ENVIAR CORREO
  async handleEnviarCorreo(data){
    console.log(data)
    // debugger
    if (data.CorreoElectronico) {
      await this.getVenta(data.IdRegistroVenta);
      await this.getDetalleVenta(data.IdRegistroVenta);
      var docpdf = await crearDocPDF(this.state.DetallesVenta,this.state.Venta);

      // let rpta = await this.sendemail(data, docpdf);
      let rpta = await enviaremail(data,docpdf);
      // await this.getVentas(this.state.Mes,this.state.Year, this.state.IdSucursal);
      await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);
      if(rpta){
        swal({
          title: 'El correo fue enviado con éxito...! ',
          text: `Cuenta destino: ${data.CorreoElectronico}`,
          icon:'success'
        })
      }else{
        swal({
          title: 'Correo no enviado, intente luego... ',
          text: `Cuenta destino: ${data.CorreoElectronico}`,
          icon:'warning'
        })
      }
    } else {
      swal({
        title: 'Atención...! ',
        text: `No cuenta con una cuenta de correo`,
        icon:'info'
      })
    }
  }

  // ANULACION DE COMPROBANTE
  async handleEnviarAnulacion(objAnular) {
    // debugger

    //verificando si está en el plazo previsto de 6 días para poder enviar la comunicación de baja
    // console.log("Fecha emision",objAnular.items[0].FechaEmision)
    const ff = moment(new Date());
    const fi = moment(objAnular.items[0].FechaEmision,'DD-MM-YYYY')
    const diferencia = ff.diff(fi, 'days')
    // await this.RestarMontoComoMovimientoSalida(objAnular); //Si está bien, comentar y descomentar despues del if(rpta.success){
      debugger
    // console.log("Anulación del comprobante: " + objAnular.items[0].Serie + " - " + objAnular.items[0].NroComprobante)
    // console.log(objAnular.cabecera.IdRegistroVenta)
    if(diferencia >= 6){
      swal({
        title:`Anulación de Comprobante`,
        text: `El Comprobante ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante}, tiene Fecha de Emisión ${objAnular.items[0].FechaEmision} y supera el período de envío dentro de los (6) días.`,
        icon:'info'
      })
    }else{
      let isOK = await swal({
        title: 'Cuidado...! ',
        text: `Desea Anular el Comprobante: ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante}?`,
        icon:'error',
        buttons: [
            'No',
            'Si'
          ],
      })
      // debugger
      if(isOK){
        let rpta = await this.sendxmlanulacion(objAnular);
        console.log(rpta);
        // debugger

        if(rpta.success){
          // Aqui realizar el movimiento de salida con ese IdRegistroVenta (objAnular.cabecera.IdRegistroVenta)
          await this.RestarMontoComoMovimientoSalida(objAnular); //Si todo sale bien, resta el monto del registro de venta al monto total del turno.

          // await this.getVentas(this.state.Mes,this.state.Year, this.state.IdSucursal); 
          await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);  
          
          swal({
            title:`Anulación de Comprobante ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante} Exitosa...! `,
            text: `Nro Ticket de Anulación: ${rpta.message}`,
            icon:'success'
          })
        }else{
          swal({
            title: 'Anulación de Comprobante Fallida...!',
            text: rpta.message,
            icon:'warning'
          })
        }

      }
    }    
  }

  async sendxmlanulacion(comprobante) {
    // debugger
    try {
      const config = {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(comprobante)
      };
      console.log(config);
      // debugger;
      const response = await fetch(`/api/configFactElectronica/ce/baja`, config);

      const xmlresponse = await response.json();
      // this.setState({ xmlresponse: xmlresponse.respuesta, isLoading: false });
      // console.log("Respuesta: ", xmlresponse.respuesta);
      console.log(xmlresponse);
      return xmlresponse;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  //CREAR ARCHIVO PDF
  async getVenta(IdRegistroVenta) {
    // var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    await fetch(`/api/ventas/get/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(Venta => {
          // console.log("Aqui debe legar los telefonos", Venta)
          this.setState({
            Venta: Venta.respuesta[0],
            isLoading: false
          })
        }
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  async getDetalleVenta(IdRegistroVenta) {
    // var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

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

  handleDescargarPDF(IdRegistroVenta) {
    return async () => {
      // console.log("handleDescargarPDF: ", IdRegistroVenta);
      await this.DescargarPDF(IdRegistroVenta);
    }
  }
  async DescargarPDF(IdRegistroVenta) {
    await this.getVenta(IdRegistroVenta);
    await this.getDetalleVenta(IdRegistroVenta);
    // console.log(this.state.ValidarImpresion)
    // if(this.state.ValidarImpresion == 1)
    debugger
      await printA4(this.state.DetallesVenta, this.state.Venta);
    // else
    //   await printTicket(this.state.DetallesVenta, this.state.Venta);
  }

  // TRAER SUCURSALES
  TraerSucursales = async ()=>{
    // debugger
    this.setState({loading:true, error:null});
    try {
        const response = await fetch(`/api/configFactElectronica/SucursalEmpresa`);
        const dataSuc = await response.json();
        //console.log(response.headers);
        this.setState({
            loading: false,
            dataSucursales: dataSuc,
        });
        // await this.getVentas(this.state.Mes, this.state.Year, this.state.IdSucursal);
        await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);
        
    }catch(error){
        this.setState({
            loading: false,
            error: error,
        });
    }
    // console.log('Sucursales: ',this.state.dataSucursales);
  };

  SucursalChange = e => {
    // console.log(e.target.value);
    //debugger
    this.setState({
        IdSucursal: parseInt(e.target.value),
        ventas:[],
    })
    // filtramos las ventas por sucursal

    // this.getVentas(this.state.Mes, this.state.Year,parseInt(e.target.value));
    this.getVentas2(this.state.fechaBusqueda,parseInt(e.target.value));

    this.intervalId = setInterval(
      // this.getVentas(this.state.Mes, this.state.Year,parseInt(e.target.value))
    this.getVentas2(this.state.fechaBusqueda,parseInt(e.target.value)
      ), 5000);

  }

  handleSavePDFList = async(vEntas) => {
    // e.preventDefault();
    const mmPageSize = [760, 450];
    const ptPageSize = mmPageSize.map(coord => coord * 2.83465);
    let doc = new jsPDF({
      orientation: "landscape",
      format: ptPageSize
    });
    
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    //   let EFiltradas = this.state.ventas.filter((venta) => {
    //     return empresa.Ruc.concat(empresa.RazonSocial).concat(empresa.NombreComercial).includes(this.state.buscar.toLowerCase()) 
    //     && empresa.Estado.includes(this.state.Activo)
    //     && empresa.Percepcion.includes(this.state.EstPercepcion)
    //     && empresa.Retenedor.includes(this.state.EstRetenedor)
    // })

    doc.setFontSize(14);
    doc.setFontType("bold");
    doc.text('RELACIÓN DEL LIBRO ELECTRÓNICO DE VENTAS ' + this.props.sesion.RazonSocial, 17, 20)
    doc.text("RUC: " + this.state.Ruc, 17, 30);
    doc.setFontType("normal");
    doc.text(`FECHA: ${this.state.fechaBusqueda}`,17,40) //${this.state.fechaBusqueda} //Esta fecha será la que reemplazará al mes y año
    
    // doc.text("APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL: ", 10, 40);

    const logoP = loadLogoByRUC(this.state.Ruc,'logo');
    const logo = await logoP;
    doc.addImage(logo, "PNG",pageWidth - 110, 10, 90, 20);

    doc.setFontSize(10);
    
    
    doc.autoTable({
      startY: 50,
      body: vEntas,
      theme: "plain",
      styles: {lineWidth:0.5},



      columns:[
        //Revisar campos correctos y comparar con excel
        {header: 'Codigo Unico Operacion', dataKey: 'CodigoUnicoOperacion'},
        {header: 'Fecha Emision', dataKey: 'FechaEmision'},
        // {header: 'Fecha Vencimiento', dataKey: 'FechaVencimiento'},
        {header: 'Tipo Comprobante', dataKey: 'TipoComprobante'},
        {header: 'Serie', dataKey: 'Serie'},
        {header: 'Numero Comprobante', dataKey: 'NumeroComprobante'},
        { header: "Estado Del Comprobante", dataKey: "Estado" },
        { header: "Modalidad de Pago", dataKey: "IdModalidadPago" },
        { header: "Dias de Credito", dataKey: "CantidadDiasCredito" },
        { header: "Fecha de Pago", dataKey: "FechaPago" },
        // {header: 'Tipo Doc. Cliente', dataKey: 'TipoDocumentoCliente'},
        {header: 'Nro Tipo Doc. Cliente', dataKey: 'NroTipoDocumentoCliente'},
        {header: 'Razon Social', dataKey: 'RazonSocial'},
        {header: 'Exportacion', dataKey: 'Exportacion'},
        {header: 'Gravadas', dataKey: 'Gravadas'},
        {header: 'Exoneradas', dataKey: 'Exoneradas'},
        {header: 'Inafectas', dataKey: 'Inafectas'},
        {header: 'ISC', dataKey: 'ISC'},
        {header: 'IGV', dataKey: 'IGV'},
        {header: 'ICBPER', dataKey: 'ICBPER'},
        {header: 'Total', dataKey: 'Total'},
        {header: 'Redondeo', dataKey: 'Redondeo'},
        {header: 'Total Redondeado', dataKey: 'TotalRedondeo'},
        {header: 'TipoCambio', dataKey: 'TipoCambio'},
        {header: 'Fecha Comprobante Modificado', dataKey: 'FechaComprobanteModificado'},
        {header: 'Codigo Tipo Comprobante Modificado', dataKey: 'CodigoTipoComprobanteModificado'},
        {header: 'Serie Comprobante Modificado', dataKey: 'SerieComprobanteModificado'},
        {header: 'Numero Comprobante Modificado', dataKey: 'NumeroComprobanteModificado'}
      ],
      styles: {
        overflow: "linebreak",
        lineWidth: 0.1,
        tableWidth: "auto",
        columnWidth: "auto",
        halign: "center"
        },
        theme: "plain"
    }).setFontSize(11);
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("MiFacturaPeru ERP", pageWidth - 7, pageHeight - 7, "right");

    doc.save("relación_Ventas.pdf");
  }



  render() {
    return (
      <>
        {/* <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Ventas"
          child="Facturación Eletrónica"
        /> */}

        <div>
          <RegistrosVentasUI
            {...this.state}
            handlefechaBusquedaChange = {this.handlefechaBusquedaChange}

            handleVerVenta={this.handleVerVenta}
            pdfViewer={this.handleSavePDFList}
            // txtPLE={this.exportTxtPLE}
            // handleMonthPickerChange={this.handleMonthPickerChange}
            handleEnviarVenta={this.handleEnviarVenta}
            handleDescargarXML={this.handleDescargarXML}
            handleDescargarPDF={this.handleDescargarPDF}
            handleEnviarAnulacion={this.handleEnviarAnulacion} //Anula el comprobante
            handleEnviarCorreo={this.handleEnviarCorreo}
            dataSucursales={this.state.dataSucursales}
            SucursalChange={this.SucursalChange}
            FiltrarSucursal={this.state.FiltrarSucursal}
            IdSucursal={this.state.IdSucursal}
          />
        </div>
      </>
    );
  }
}

export default RegistrosVentas;
