import moment from 'moment';
import React, {Component} from "react";
import RegistrosVentasUI from "./ListaRegistrosVentasUI";
import jsPDF from "jspdf";
import swal from "sweetalert";
import printA4, {crearDocPDF} from "../../helpers/A4";
import {loadLogoByRUC, enviaremail} from "../../helpers/funcionesGlobales";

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
        this.handleVerVenta = this.handleVerVenta.bind(this);
        this.handleSavePDFList = this.handleSavePDFList.bind(this);
        this.handleDescargarPDF = this.handleDescargarPDF.bind(this);
        this.exportTxtPLE = this.exportTxtPLE.bind(this);
        this.getRUC = this.getRUC.bind(this);
        this.downloadPLE = this.downloadPLE.bind(this);
        this.handleEnviarVenta = this.handleEnviarVenta.bind(this);
        this.handleEnviarAnulacion = this.handleEnviarAnulacion.bind(this);
        this.handleEnviarCorreo = this.handleEnviarCorreo.bind(this);
        this.TraerSucursales = this.TraerSucursales.bind(this);
        this.traerFechaBase = this.traerFechaBase.bind(this);
        this.RestarMontoComoMovimientoSalida = this.RestarMontoComoMovimientoSalida.bind(this);
    }

    componentDidMount() {
        const Fecha = new Date();
        this.traerFechaBase()

        this.setState({
            Mes: Fecha.getMonth(),
            Year: Fecha.getFullYear()
        });
        this.DatosUser();
        this.getRUC();
    }


    traerFechaBase = async () => {
        try {
            const response = await fetch(`/api/ventas/traerFecha/Base`);
            const fechaBusqueda = await response.json();
            //("fechaBusquedaDB: ", fechaBusqueda.respuesta[0].fechaBusqueda)
            this.setState({
                fechaBusqueda: fechaBusqueda.respuesta[0].fechaBusqueda
            })
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }
    RestarMontoComoMovimientoSalida = async (objAnular) => {
        //Aqui se va agregar el movimiento en base al turno
        try {
            const res = await fetch(`/api/cajas/addMov/anulacionMov`, {
                method: 'POST',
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
            ////(res.json())
        } catch (err) {
            //(err)
        }
    }

    componentWillUnmount() {
        clearInterval(this.intervalId);
    }

    async DatosUser() {
        try {
            //
            const response = await fetch(`/api/configFactElectronica/User`);
            const data = await response.json();
            //(data.objuser)
            this.setState({
                IdSucursal: data.objuser.IdSucursal
            })

            await this.ValidarRol()
        } catch (error) {
            console.error(error.message)
        }
    }

    async ValidarRol() {
        //
        try {
            const response = await fetch(`/api/configFactElectronica/ChangeSucursal`);
            const data = await response.json();
            //(data)
            this.setState({
                FiltrarSucursal: true
            })
        } catch (error) {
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
    //       // //(ventas.respuesta.length) // ver si son con corchetes [] o no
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
                    // //(ventas.respuesta.length) // ver si son con corchetes [] o no
                    this.setState({
                        ventas: ventas.respuesta,
                        isLoading: false,
                        mostrarBotonesImpresion: ventas.respuesta.length > 0 ? true : false //verificar si basta con esto o tengo que meter una condicional con null
                    })
                    await this.getReportePLE2(fechaBusqueda);
                }
            )
            .catch(error => this.setState({error, isLoading: false}));
    }

    async getPLE(Mes, Year) {
        try {
            const response = await fetch(`/api/ventas/ple/${Mes}/${Year}`);
            const ple = await response.json();
            this.setState({ple: ple.respuesta, isLoading: false});
            return ple;
        } catch (error) {
            this.setState({error, isLoading: false});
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
            this.setState({reportePLE: reportePLE.respuesta, isLoading: false});

            return reportePLE;
        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    async getRUC() {
        try {
            const response = await fetch(`/api/ventas/ruc`);
            const Ruc = await response.json();
            this.setState({Ruc: Ruc.respuesta[0].Ruc, isLoading: false});
        } catch (error) {
            this.setState({error, isLoading: false});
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
            //(MES);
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

    handlefechaBusquedaChange = async (e) => {

        let fechaBusqueda = e.target.value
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

    async sendxml(IdRegistroVentas) {
        try {
            const response = await fetch(`/api/configFactElectronica/ce/${IdRegistroVentas}`);
            const rpta = await response.json();
            if (!rpta.success) {
                swal({
                    title: 'Error de Envío ',
                    text: `El Comprobante Electrónico no fué enviado al Operador`,
                    icon: 'warning'
                })
            } else {
                swal({
                    title: 'Envío Satisfactorio...! ',
                    text: `El Comprobante fué enviado al Operador verifique el Código de Respuesta`,
                    icon: 'success'
                })
            }

        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }


    async handleEnviarCorreo(data) {

        if (data.CorreoElectronico) {
            await this.getVenta(data.IdRegistroVenta);
            await this.getDetalleVenta(data.IdRegistroVenta);
            var docpdf = await crearDocPDF(this.state.DetallesVenta, this.state.Venta);

            let rpta = await enviaremail(data, docpdf);

            await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);
            if (rpta) {
                swal({
                    title: 'El correo fue enviado con éxito...! ',
                    text: `Cuenta destino: ${data.CorreoElectronico}`,
                    icon: 'success'
                })
            } else {
                swal({
                    title: 'Correo no enviado, intente luego... ',
                    text: `Cuenta destino: ${data.CorreoElectronico}`,
                    icon: 'warning'
                })
            }
        } else {
            swal({
                title: 'Atención...! ',
                text: `No cuenta con una cuenta de correo`,
                icon: 'info'
            })
        }
    }


    async handleEnviarAnulacion(objAnular) {
        const ff = moment(new Date());
        const fi = moment(objAnular.items[0].FechaEmision, 'DD-MM-YYYY')
        const diferencia = ff.diff(fi, 'days')

        if (diferencia >= 6) {
            swal({
                title: `Anulación de Comprobante`,
                text: `El Comprobante ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante}, tiene Fecha de Emisión ${objAnular.items[0].FechaEmision} y supera el período de envío dentro de los (6) días.`,
                icon: 'info'
            })
        } else {
            let isOK = await swal({
                title: 'Cuidado...! ',
                text: `Desea Anular el Comprobante: ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante}?`,
                icon: 'error',
                buttons: [
                    'No',
                    'Si'
                ],
            })

            if (isOK) {
                let rpta = await this.sendxmlanulacion(objAnular);

                if (rpta.success) {

                    await this.RestarMontoComoMovimientoSalida(objAnular);
                    await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);

                    swal({
                        title: `Anulación de Comprobante ${objAnular.items[0].Serie}-${objAnular.items[0].NroComprobante} Exitosa...! `,
                        text: `Nro Ticket de Anulación: ${rpta.message}`,
                        icon: 'success'
                    })
                } else {
                    swal({
                        title: 'Anulación de Comprobante Fallida...!',
                        text: rpta.message,
                        icon: 'warning'
                    })
                }

            }
        }
    }

    async sendxmlanulacion(comprobante) {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(comprobante)
            };
            const response = await fetch(`/api/configFactElectronica/ce/baja`, config);

            const xmlresponse = await response.json();

            return xmlresponse;
        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    //CREAR ARCHIVO PDF
    async getVenta(IdRegistroVenta) {

        await fetch(`/api/ventas/get/${IdRegistroVenta}`)
            .then(response => response.json())
            .then(Venta => {
                    // //("Aqui debe legar los telefonos", Venta)
                    this.setState({
                        Venta: Venta.respuesta[0],
                        isLoading: false
                    })
                }
            )
            .catch(error => this.setState({error, isLoading: false}));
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
            .catch(error => this.setState({error, isLoading: false}));
    }

    handleDescargarPDF(IdRegistroVenta) {
        return async () => {
            // //("handleDescargarPDF: ", IdRegistroVenta);
            await this.DescargarPDF(IdRegistroVenta);
        }
    }

    async DescargarPDF(IdRegistroVenta) {
        await this.getVenta(IdRegistroVenta);
        await this.getDetalleVenta(IdRegistroVenta);
        // //(this.state.ValidarImpresion)
        // if(this.state.ValidarImpresion == 1)

        await printA4(this.state.DetallesVenta, this.state.Venta);
        // else
        //   await printTicket(this.state.DetallesVenta, this.state.Venta);
    }

    // TRAER SUCURSALES
    TraerSucursales = async () => {
        //
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/configFactElectronica/SucursalEmpresa`);
            const dataSuc = await response.json();
            ////(response.headers);
            this.setState({
                loading: false,
                dataSucursales: dataSuc,
            });
            // await this.getVentas(this.state.Mes, this.state.Year, this.state.IdSucursal);
            await this.getVentas2(this.state.fechaBusqueda, this.state.IdSucursal);

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
        // //('Sucursales: ',this.state.dataSucursales);
    };

    SucursalChange = e => {
        // //(e.target.value);
        //
        this.setState({
            IdSucursal: parseInt(e.target.value),
            ventas: [],
        })
        // filtramos las ventas por sucursal

        // this.getVentas(this.state.Mes, this.state.Year,parseInt(e.target.value));
        this.getVentas2(this.state.fechaBusqueda, parseInt(e.target.value));

        this.intervalId = setInterval(
            // this.getVentas(this.state.Mes, this.state.Year,parseInt(e.target.value))
            this.getVentas2(this.state.fechaBusqueda, parseInt(e.target.value)
            ), 5000);

    }

    handleSavePDFList = async (vEntas) => {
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


        doc.setFontSize(14);
        doc.setFontType("bold");
        doc.text('RELACIÓN DEL LIBRO ELECTRÓNICO DE VENTAS ' + this.props.sesion.RazonSocial, 17, 20)
        doc.text("RUC: " + this.state.Ruc, 17, 30);
        doc.setFontType("normal");
        doc.text(`FECHA: ${this.state.fechaBusqueda}`, 17, 40)

        const logoP = loadLogoByRUC(this.state.Ruc, 'logo');
        const logo = await logoP;
        doc.addImage(logo, "PNG", pageWidth - 110, 10, 90, 20);

        doc.setFontSize(10);


        doc.autoTable({
            startY: 50,
            body: vEntas,
            theme: "plain",
            styles: {lineWidth: 0.5},

            columns: [
                {header: 'Codigo Unico Operacion', dataKey: 'CodigoUnicoOperacion'},
                {header: 'Fecha Emision', dataKey: 'FechaEmision'},
                {header: 'Tipo Comprobante', dataKey: 'TipoComprobante'},
                {header: 'Serie', dataKey: 'Serie'},
                {header: 'Numero Comprobante', dataKey: 'NumeroComprobante'},
                {header: "Estado Del Comprobante", dataKey: "Estado"},
                {header: "Modalidad de Pago", dataKey: "IdModalidadPago"},
                {header: "Dias de Credito", dataKey: "CantidadDiasCredito"},
                {header: "Fecha de Pago", dataKey: "FechaPago"},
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
            // "styles": {
            //     overflow: "linebreak",
            //     lineWidth: 0.1,
            //     tableWidth: "auto",
            //     columnWidth: "auto",
            //     halign: "center"
            // },
            // "theme": "plain"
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
                        handlefechaBusquedaChange={this.handlefechaBusquedaChange}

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
