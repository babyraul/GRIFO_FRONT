import React from 'react';
import '../styles/tabla.css';
import LinkButton from "../../componentes/LinkButton";
//componentes
import JsBarcode from 'jsbarcode';
import { Style, Section } from "../../pages/RegistroVentas/ClasesImpresion";
import swal from "sweetalert";
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
//Pdf
import jsPDF from "jspdf";
//React-Table
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import ReactExport from "react-data-export";
import "react-moment";
import moment from "moment";
import { BotonPDFpequeno, BotonExcel, BotonAdd, BotonRemovePequeño ,BotonPDF, BotonEditar, BotonDelete } from "../Plantillas/Botones";
import Notify from '../Notify';
import { loadLogoByRUC } from '../../helpers/funcionesGlobales';
const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            data: {
                GuiasRemision:[]
            },
            dataGuia: {
              GuiaRemision:[]
            },
            NombresUbig:[],
            NombresUbigSalida:[],
            NombresUbigLlegada:[],
            IdSucursal: '',
            dataSucursal: [],
            Ruc: '',
            RazonSocial: '',
            Sucursal:'',
            Direccion: '',
            IdEmpresa:'',
            loading: true,
            error:null,
            statusModal: false,
        }
        this.obtenerGuiasRemision=this.obtenerGuiasRemision.bind(this)
        this.handleSavePDF = this.handleSavePDF.bind(this)
        this.getInfoSucursal = this.getInfoSucursal.bind(this)
    }

    componentDidMount(){
        this.getInfoSucursal()
        this.obtenerGuiasRemision()
        this.intervalo = setInterval(this.obtenerGuiasRemision,1500);
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }

    obtenerGuiasRemision = async () =>{
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/guiaRemision/List');
            const data = await response.json();
            this.setState({
                loading: true,
                data: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    //Cambiar acá si es necesario mostrar más datos en el pdf
    handleSavePDF(e) {
        e.preventDefault();
        let doc = new jsPDF({
          orientation: "landscape"
        });
        
        var pageHeight =
          doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
          doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(12);
        doc.text("RELACION DE GUIAS DE REMISION", 110, 10);
        // console.log(this.state.data.GuiasRemision)
        doc.autoTable({
          body: this.state.data.GuiasRemision ,
          columns:[
            {header: 'Guia', dataKey: 'SerieNumeroComprobante'},
            {header: 'Motivo De Traslado', dataKey: 'MotivoDeTraslado'},
            {header: 'Fecha de Inicio de Traslado', dataKey: 'FechaInicioTraslado'},
            {header: 'Ubigeo Salida', dataKey: 'UbigeoSalida'},
            {header: 'Ubigeo Llegada', dataKey: 'UbigeoLlegada'},
            {header: 'Direccion Llegada', dataKey: 'DireccionLlegada'},
            {header: 'Peso(Kg)', dataKey: 'Peso'}
          ],
          startY: 20,
          margin: 5,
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
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
        doc.save("relación_GuiasRemision.pdf");
      }

      getDataExportExcel(dataSet) {
        return [
          {
            columns: [
              {
                title: `RELACION DE GUIAS DE REMISIÓN `,
                width: { wpx: 80 }
              }
            ],
            data:[]
          },
          {
            columns:[
              {
                title: `GUIA`,
                width: { wpx: 150 }
              },
              {
                title: `MOTIVO DE TRASLADO`,
                width: { wpx: 150 }
              },
              {
                title: `FECHA DE INICIO DE TRASLADO `,
                width: { wpx: 200 }
              },
              {
                title: `UBIGEO DE SALIDA`,
                width: { wpx: 150 }
              },
              {
                title: `UBIGEO DE LLEGADA `,
                width: { wpx: 80 }
              },
              {
                title: `DIRECCION DE LLEGADA  `,
                width: { wpx: 150 }
              },
              {
                title: `PESO(Kg)`,
                width: { wpx: 150 }
              }
            ],
            data: dataSet.map(row => {
              return [
                {
                  value: row.SerieNumeroComprobante,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.MotivoDeTraslado,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.FechaInicioTraslado,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.UbigeoSalida,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.UbigeoLlegada,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.DireccionLlegada,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Peso,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                }
              ];
            })
          }
        ];
      }

      handleSavePDFitem = async(IdGuiaRemision) => {
        Notify("Creando Documento, por favor espere", "success", 1500);
        // debugger
        //Traer Guia de Remision por Id y Traer Detalle de la guia de remision por Id
        let x=7
        let y=32

        await this.obtenerGuiaRemisionPorId(IdGuiaRemision)
        let logoP = await loadLogoByRUC(this.state.dataSucursal[0].Ruc, "logo"); //Cambiar por Files/Logos
        let logo = await logoP;
        

      
        debugger;
        // console.log(this.state.dataGuia.GuiaRemision[0].SerieGR)
        //Capturar la data y construir el pdf
        console.log(this.state.dataGuia.GuiaRemision)
        const nombreArchivo = this.state.dataGuia.GuiaRemision[0].SerieGR + "-" + this.state.dataGuia.GuiaRemision[0].NumeroComprobanteGR;
        let seNum = nombreArchivo.slice(1,-8)
        // console.log(seNum)

        JsBarcode("#barcode", `${seNum+this.state.dataGuia.GuiaRemision[0].NumeroComprobanteGR}`, {
          format: "itf",
        });
        const codBar = document.querySelector('img#barcode');
        // console.log(codBar)
        //Inicia el documento
        let doc = new jsPDF({});

        
        doc.addImage(logo, "JPEG", 5, 5, 60, 15);
        doc.addImage(codBar.src, "JPEG", 78, 5, 40, 11);
        
        const pageHeight =
          doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth =
          doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

          // doc.rect(140, 4, 56, 30)

          doc.setFontSize(13);
          doc.setFontType("normal");
          doc.text(`    R.U.C. ${this.state.dataSucursal[0].Ruc}`, 141, 12);
        
          doc.setFontSize(13);
          doc.setFontType("bold");
          doc.text("    GUÍA DE REMISION", 141, 17);
          doc.text("   REMITENTE", 151, 22);
        
          doc.setFontType("bold");
          doc.setFontSize(14);
          doc.text(
            `     ${this.state.dataGuia.GuiaRemision[0].SerieGR.toUpperCase() + " - Nº " + this.state.dataGuia.GuiaRemision[0].NumeroComprobanteGR}`,
            141,
            27
          );

          doc.setFontSize(7);
          doc.setFontType("normal");
          let EmpresaTittleStyle = new Style(7, "", 1.5);
          let EmpresaTittleSection = new Section(
            doc,
            x,
            23,
            EmpresaTittleStyle,
            130
          );
          EmpresaTittleSection.write(`${this.state.dataSucursal[0].Nombre}: ${this.state.dataSucursal[0].Direccion} - ${this.state.NombresUbig[0].NombreRegion.toUpperCase()} - ${this.state.NombresUbig[0].Provincia.toUpperCase()} - ${this.state.NombresUbig[0].Distrito.toUpperCase()}`, EmpresaTittleStyle);
            y=y+3
          //Empiezo a manejar el style y section 
          EmpresaTittleStyle = new Style(8, "normal", 1.5);
          EmpresaTittleSection = new Section(
            doc,
            x,
            y,
            EmpresaTittleStyle,
            0
          );
          // doc.rect(x-1, y-3, 41, 9)
          // doc.rect(x+45 , y-3, 55, 9)
          EmpresaTittleSection.write("FECHA DE                                               FECHA DE INICIO ", EmpresaTittleStyle);
          EmpresaTittleSection.write("EMISION                                                  DE TRASLADO", EmpresaTittleStyle);

          EmpresaTittleStyle = new Style(11, "", 1.5);
          EmpresaTittleSection = new Section(
            doc,
            x+17,
            y+3,
            EmpresaTittleStyle,
            0
          );
          EmpresaTittleSection.write(`${moment(this.state.dataGuia.GuiaRemision[0].FechaEmision).format("DD/MM/YYYY")}                                        ${moment(this.state.dataGuia.GuiaRemision[0].FechaInicioTraslado).format("DD/MM/YYYY")}`, EmpresaTittleStyle);
          //eMPIEZAN LOS DATOS DOMICILIO PARTIDA LLEGADA DESTINATARIO Y UNIDAD DE TRANSPORTE
          x=x-1
          y=y+9
          //Cuadrados con una linea separadora -> domicilio de partida, llegada
          doc.rect(x, y, 93, 27)
          doc.line(x, y+6, x+93,y+6)
          doc.rect(x+99, y, 93, 27)
          doc.line(x+99, y+6, x+99+93, y+6)
            y=y-3
          let DomicilioStyle = new Style(11, "bold", 1.5);
          let DomicilioSection = new Section(
            doc,
            x+20,
            y+4,
            DomicilioStyle,
            0
          );
          DomicilioSection.write("   DOMICILIO DE PARTIDA                                                    DOMICILIO DE LLEGADA", DomicilioStyle)
          DomicilioStyle = new Style(9, "", 1.5);
          DomicilioSection = new Section(
            doc,
            x+2,
            y+10,
            DomicilioStyle,
            80
          );
          DomicilioSection.write(`DIRECCION: ${this.state.dataGuia.GuiaRemision[0].DireccionSalida}`, DomicilioStyle)
          DomicilioSection.write(`DISTRITO: ${this.state.NombresUbigSalida[0].Distrito.toUpperCase()} PROV.: ${this.state.NombresUbigSalida[0].Provincia.toUpperCase()} DEP.: ${this.state.NombresUbigSalida[0].NombreRegion.toUpperCase()}`, DomicilioStyle)

          DomicilioStyle = new Style(9, "", 1.5);
          DomicilioSection = new Section(
            doc,
            x+101,
            y+10,
            DomicilioStyle,
            80
          );
          DomicilioSection.write(`DIRECCION: ${this.state.dataGuia.GuiaRemision[0].DireccionLlegada.toUpperCase()}`, DomicilioStyle)
          DomicilioSection.write(`DISTRITO: ${this.state.NombresUbigLlegada[0].Distrito.toUpperCase()} PROV.: ${this.state.NombresUbigLlegada[0].Provincia.toUpperCase()} DEP.: ${this.state.NombresUbigLlegada[0].NombreRegion.toUpperCase()}`, DomicilioStyle)
            y= y+33
          //Cuadrados con una linea separadora -> domicilio de partida, llegada
          doc.rect(x, y, 93, 30)
          doc.line(x, y+6, x+93,y+6)
          doc.rect(x+99, y, 93, 30)
          doc.line(x+99, y+6, x+99+93, y+6)
          y=y-3
          let destinatarioTransporteStyle = new Style(11, "bold", 1.5);
          let destinatarioTransporteSection = new Section(
            doc,
            x+20,
            y+4,
            destinatarioTransporteStyle,
            0
          );
          destinatarioTransporteSection.write("            DESTINATARIO                                              UNIDAD DE TRANSPORTE Y CONDUCTOR", destinatarioTransporteStyle)
          
          destinatarioTransporteStyle = new Style(9, "", 1.5);
          destinatarioTransporteSection = new Section(
            doc,
            x+2,
            y+10,
            destinatarioTransporteStyle,
            90
          );
          destinatarioTransporteSection.write(`APELLIDOS Y NOMBRES O RAZON SOCIAL: `, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(` ${this.state.dataGuia.GuiaRemision[0].Cliente.toUpperCase()}`, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(`RUC: ${this.state.dataGuia.GuiaRemision[0].NroTipoDocumento.length == 8? "-":this.state.dataGuia.GuiaRemision[0].NroTipoDocumento} `, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(`TIPO DOCUMENTO IDENTIDAD:  ${this.state.dataGuia.GuiaRemision[0].TipoDocumentoCliente.toUpperCase()}    Nº ${this.state.dataGuia.GuiaRemision[0].NroTipoDocumento.toUpperCase()}`, destinatarioTransporteStyle)

          destinatarioTransporteStyle = new Style(9, "", 1.5);
          destinatarioTransporteSection = new Section(
            doc,
            x+101,
            y+10,
            destinatarioTransporteStyle,
            80
          );
          
          destinatarioTransporteSection.write(`VEHICULO MARCA Y PLACA Nº: ${this.state.dataGuia.GuiaRemision[0].Vehiculo?this.state.dataGuia.GuiaRemision[0].Vehiculo.toUpperCase():"-"} `, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(`CERTIFICADO DE INSCRIPCION: ${this.state.dataGuia.GuiaRemision[0].certificadoInscripcion? this.state.dataGuia.GuiaRemision[0].certificadoInscripcion.toUpperCase(): "-"}`, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(`LICENCIA CONDUCTOR 1 Nº ${this.state.dataGuia.GuiaRemision[0].NumeroLicencia1? this.state.dataGuia.GuiaRemision[0].NumeroLicencia1.toUpperCase(): "-"}`, destinatarioTransporteStyle)
          destinatarioTransporteSection.write(`LICENCIA CONDUCTOR 2 Nº ${this.state.dataGuia.GuiaRemision[0].NumeroLicencia2?this.state.dataGuia.GuiaRemision[0].NumeroLicencia2.toUpperCase():"-"}`, destinatarioTransporteStyle)
          
          y= y+37
          // doc.rect(x, y, 192, 127)
          // doc.line(x, y+8, x+192,y+8)
          // doc.line(x, y+115, x+192,y+115)
          
          let TransporteStyle = new Style(9, "bold", 1.5);
          let TransporteSection = new Section(
            doc,
            x+2,
            y+5,
            TransporteStyle,
            0
          );
          
          // TransporteSection.write(`      CODIGO                                            DESCRIPCION                                                   CANTIDAD            UNID. DE MED.        PESO`, TransporteStyle)
          //AQUI VAN LOS PRODUCTOS
          const startYTabla = Math.max(TransporteSection.y, TransporteSection.y);
          doc.setFontSize(8);
          doc.autoTable({
            body: this.state.dataGuia.GuiaRemision,
            bodyStyles: { fontSize: 7 },
            headStyles: { fontSize: 8 },
            startY: y,
            margin: {
              right: 12,
              left: 6,
              bottom: 10
            },
            columnStyles: {
              NombreProducto: { columnWidth: 60 },
              PrecioVenta:{halign:'right'},
              Importe:{halign:'right'},
            },
            styles: {
              overflow: "linebreak",
              lineWidth: 0.1,
              tableWidth: "auto",
              columnWidth: "auto",
              halign: "center"
            },
            PageBreak: "avoid",
            columns: [
              { header: "ITEM", dataKey: "Indice" },
              { header: "DESCRIPCIÓN", dataKey: "NombreProducto" },
              { header: "CANTIDAD", dataKey: "Cantidad" },
              { header: "MEDIDA", dataKey: "Unidad" },
              { header: "PESO", dataKey: "Peso" },
            ],
            theme: "plain"
          });

          //DESDE ACA EMPIEZA A CORRER EN BASE AL TAMAÑO DE LA TABLA
          
          let finalTable = doc.autoTable.previous.finalY;
          let PiePagStyle = new Style(9, "bold", 1.5);
          let PiePagSection = new Section(
            doc,
            134,
            finalTable+4,
            PiePagStyle,
            60
          );
          PiePagSection.write(`TOTAL ITEMS: ${this.state.dataGuia.GuiaRemision.length}     PESO: ${this.state.dataGuia.GuiaRemision[0].PesoTotal} Kg`, PiePagStyle)
          if(pageHeight - finalTable < 54){ //50 es el tamaño del pie de pagina
            // console.log(pageHeight, " - ",finalTable)
            doc.addPage();
          }else {
              // console.log("menor")
            }
          //Aqui la parte del final
          

          y=finalTable+2
          doc.rect(x, pageHeight-56, 60, 25)
          doc.line(x, pageHeight-50, x+60,pageHeight-50)
          doc.rect(x+63, pageHeight-56, 80, 25)
          doc.line(x+63,  pageHeight-50, x+63+80,pageHeight-50)
          doc.rect(x+63+83, pageHeight-56, 46, 48)

          PiePagStyle = new Style(9, "bold", 1.5);
          PiePagSection = new Section(
            doc,
            x+2,
            pageHeight-53,
            PiePagStyle,
            0
          );
          PiePagSection.write(`                 TRANSPORTISTA                                                   MOTIVO DE TRASLADO                                           RECIBI CONFORME`, PiePagStyle)
          
          PiePagStyle = new Style(8, "", 1.5);
          PiePagSection = new Section(
            doc,
            x+2,
            pageHeight-47,
            PiePagStyle,
            60
          );
          PiePagSection.write(`NOMBRE:`, PiePagStyle)  
          PiePagSection.write(`RUC:`, PiePagStyle)  
          PiePagStyle = new Style(8, "", 1.5);
          PiePagSection = new Section(
            doc,
            x+65,
            pageHeight-47,
            PiePagStyle,
            60
          );
          PiePagSection.write(`${this.state.dataGuia.GuiaRemision[0].IdMotivoDeTraslado} - ${this.state.dataGuia.GuiaRemision[0].NombreMotivoTraslado}`, PiePagStyle)
          PiePagSection.write(`${this.state.dataGuia.GuiaRemision[0].DescripcionMotivoTraslado}`, PiePagStyle) 
          
          doc.line(x+5, pageHeight-36, x+55,pageHeight-36)
          PiePagSection = new Section(
            doc,
            x+2,
            pageHeight-34,
            PiePagStyle,
            60
          );
          PiePagSection.write(`                                 FIRMA`, PiePagStyle)
          //Comprobante de pago
          doc.rect(x, pageHeight-28, 60, 20)
          doc.line(x, pageHeight-22, x+60,pageHeight-22)
          doc.rect(x+63, pageHeight-28, 80, 20)
          doc.line(x+63, pageHeight-22, x+63+80,pageHeight-22)
          // y = y+34
          PiePagStyle = new Style(9, "bold", 1.5);
          PiePagSection = new Section(
            doc,
            x+2,
            pageHeight-25,
            PiePagStyle,
            0
          );

          PiePagSection.write(`                 DOC. REFERENCIA                                                          COMENTARIOS `, PiePagStyle)
          
          PiePagStyle = new Style(8, "", 1.5);
          PiePagSection = new Section(
            doc,
            x+2,
            pageHeight-19,
            PiePagStyle,
            0
          );
          if(this.state.dataGuia.GuiaRemision[0].IdTipoDocumentoSunat == 1){
            PiePagSection.write(`TIPO: VALE`, PiePagStyle) 
          } else if(this.state.dataGuia.GuiaRemision[0].IdTipoDocumentoSunat == 2){
            PiePagSection.write(`TIPO: FACTURA`, PiePagStyle) 
          }else if(this.state.dataGuia.GuiaRemision[0].IdTipoDocumentoSunat == 4){
            PiePagSection.write(`TIPO: BOLETA`, PiePagStyle) 
          }
            
          PiePagSection.write(`Nº: ${this.state.dataGuia.GuiaRemision[0].numYCorrelativo}`, PiePagStyle) 

          //Motivos de Traslado contenido
          
          //RECIBI CONFORME
          doc.line(x+150, pageHeight-13, x+189,pageHeight-13)
          PiePagSection.write(`                                                                                                                                                                                                                       FIRMA, SELLO Y FECHA `, PiePagStyle) 
          PiePagSection = new Section(
            doc,
            x+65,
            pageHeight-18,
            PiePagStyle,
            60
          );
          // console.log(this.state.dataGuia.GuiaRemision[0])
          PiePagSection.write(`${this.state.dataGuia.GuiaRemision[0].ComentarioAdicional}`, PiePagStyle) 



        // doc.autoP brint();
        // window.open(doc.output("bloburl"), "_blank");
              
        doc.save(nombreArchivo + ".pdf");
        
      }

      obtenerGuiaRemisionPorId = async (IdGuiaRemision) =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/guiaRemision/guiaPorId/${IdGuiaRemision}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataGuia: data
            })
            console.log(data)
            await this.obtenerNombreUbigeoSalida(data.GuiaRemision[0].IdUbigeoSalida);
            await this.obtenerNombreUbigeoLlegada(data.GuiaRemision[0].IdUbigeoLlegada)
        }catch(error){
            this.setState({loading: false, error: error})
        }
      }

      // loadImage = async(url, tipoImagen) => {
      //   const response = await fetch(``);
      //   const data = response
      //   return new Promise(resolve => {
      //     let img = new Image();
      //     img.onload = () => resolve(img);
      //     img.crossOrigin = "anonymous";
      //     // img.style.height = "40px";
      //     // img.style.width = "40px";
          
      //     // console.log("getLogos ",data)
      //     img.src = `${process.env.REACT_APP_API_FACTURADOR_URL}/download/img/${this.state.Ruc}/${tipoImagen}`;
      //   });
      // }

        getInfoSucursal = async() => {
          this.setState({ loading: true, error: null });
          try {
              const response = await fetch(`/api/guiaRemision/InfoEmpresa`);
              const data = await response.json();
              this.setState({
                  loading: false,
                  IdSucursal: data[0].IdSucursal,
                  dataSucursal: data,
                  Ruc: data[0].Ruc,
                  RazonSocial: data[0].RazonSocial,
                  Sucursal:data[0].Nombre,
                  Direccion: data[0].Direccion,
                  IdEmpresa:data[0].IdEmpresa
              });
              // console.log(data) 
              await this.obtenerNombreUbigeo(data[0].IdUbigeo);
          } catch (error) {
              this.setState({
                  loading: false,
                  error: error,
              });
          }
        
      }
      obtenerNombreUbigeo = async(IdUbigeo) => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/ubigeos/InfoUbigeoEmpresa/${IdUbigeo}`);
            const data = await response.json();
            // console.log(data)
            this.setState({
              NombresUbig: data
            });
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
      }
      obtenerNombreUbigeoSalida = async(IdUbigeo) => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/ubigeos/InfoUbigeoEmpresa/${IdUbigeo}`);
            const data = await response.json();
            // console.log(data)
            this.setState({
              NombresUbigSalida: data
            });
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
      }
      obtenerNombreUbigeoLlegada = async(IdUbigeo) => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/ubigeos/InfoUbigeoEmpresa/${IdUbigeo}`);
            const data = await response.json();
            // console.log(data)
            this.setState({
              NombresUbigLlegada: data
            });
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
      }

      deleteGuia = async(IdGuiaRemision) => {
          const willDelete = await swal({
            title: "¿Está seguro?",
            text: "¿Borrar Guía de Remisión?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
            closeOnClickOutside: false
          });
    
          if (willDelete) {
            await this.EliminarGuia(IdGuiaRemision)
          }
      }

      EliminarGuia = (IdGuiaRemision) => {
        // console.log(IdGuiaRemision)
        try {
          fetch(`/api/guiaRemision/delete/${IdGuiaRemision}`,{
              method:"DELETE",
              headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
              }
          })
          .then(()=>this.obtenerGuiasRemision())
      } catch (error) {
          this.setState({
              loading: false,
              error: error
          });
      }
      }
      verificarSerie = async() => {
        //Valido
        // this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/guiaRemision/verificarNumSerie`);
            const data = await response.json();
            // console.log(data.ExisteGR)
            if(data.ExisteGR == 0)
              return Notify ("Configurar 'Guia de Remisión' para esta caja en Puntos de Venta.","warning",2000);
            else
              this.props.history.push('/GuiaRemision')
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
        //Redirijo a add guia remision
        // this.props.history.push('/GuiaRemision')
      }


    render(){
      if(this.state.loading === false && this.state.dataGuia.length == 0){
        return <PageLoading/>;
    }
        const dataExport = this.getDataExportExcel(this.state.data.GuiasRemision)
        // console.log(dataExport)
            return(
                <React.Fragment>
                  <img hidden id='barcode' />
                  <div id="productosContainer">
                    <div className="container">
                        <div className="row mb-3" >
                                <div align="right" className="col-12">
                                    <BotonAdd 
                                        // to= "/GuiaRemision"
                                        onClick={this.verificarSerie}
                                        title="Nueva Guía de Remisión"
                                        className="mr-3"
                                    />
                                    <BotonPDF 
                                        title="Guardar PDF"
                                        onClick={this.handleSavePDF}
                                        className="mr-3"
                                    />
                                    <ExcelFile
                                        element={
                                        <BotonExcel type="button" title="Guardar Excel"/>
                                        }
                                        filename={`relación_Guias`}
                                    >
                                    <ExcelSheet
                                        dataSet={dataExport}
                                        name="GuiasFile"
                                    >
                                    </ExcelSheet>
                                    </ExcelFile>
                                </div>
                                {/* <label className="m-3"> Retenedor: </label>
                                <select onChange={this.RetenedorChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>

                                <label className="m-3"> Percepcion: </label>
                                <select onChange={this.PercepcionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select> */}
                            <br></br>
                            <ReactTable 
                            data={this.state.data.GuiasRemision}
                            filterable
                            defaultFilterMethod={(filter, row) =>
                                String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                      {
                                        Header: "Acciones",
                                        accessor: "Editar",
                                        width:180,
                                        filterable: false,
                                        Cell: (f) => {
                                            return (
                                              <React.Fragment>
                                                <div align="center">
                                                  {/* <BotonEditar Revisar que no esta funcionando
                                                  to={"/guiaRemision/Edit/" + f.original.IdGuiaRemision}
                                                  title="Editar"
                                                  className="mr-2"
                                                 /> */}
                                                <BotonPDFpequeno
                                                  // to={"/almacenes/edit/" + f.original.IdAlmacen}
                                                  title="Guardar PDF"
                                                  onClick={() => this.handleSavePDFitem(f.original.IdGuiaRemision)}
                                                  className="mr-2"
                                                />
                                                <BotonDelete
                                                    // to={"/almacenes/edit/" + f.original.IdAlmacen}
                                                    title="Eliminar Guia de Remisión"
                                                    onClick={() => this.deleteGuia(f.original.IdGuiaRemision)}
                                                    className="mr-2"
                                                />   </div>
                                                </React.Fragment>                                               
                                            );
                                        },
                                    },
                                            {
                                            Header: "Guía",
                                            id:"SerieNumeroComprobante",
                                            accessor: "SerieNumeroComprobante",
                                            width:150,
                                            accessor: d => d.SerieNumeroComprobante,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["SerieNumeroComprobante"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Motivo",
                                            id:"MotivoDeTraslado",
                                            accessor: "MotivoDeTraslado",
                                            width:200,
                                            accessor: d => d.MotivoDeTraslado,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["MotivoDeTraslado"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Inicio de traslado",
                                            id:"FechaInicioTraslado",
                                            accessor: "FechaInicioTraslado",
                                            width:150,
                                            accessor: d => d.FechaInicioTraslado,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["FechaInicioTraslado"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Vehiculo",
                                            id:"Vehiculo",
                                            accessor: "Vehiculo",
                                            width:100,
                                            accessor: d => d.Vehiculo,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Vehiculo"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Transportista",
                                            id:"Transportista",
                                            accessor: "Transportista",
                                            width:100,
                                            accessor: d => d.Transportista,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Transportista"] }),
                                            filterAll: true
                                        },
                                        // {
                                        //     Header: "CoTransportista",
                                        //     id:"CoTransportista",
                                        //     accessor: "CoTransportista",
                                        //     width:100,
                                        //     accessor: d => d.CoTransportista,
                                        //     filterMethod: (filter, rows) =>
                                        //         matchSorter(rows, filter.value, { keys: ["CoTransportista"] }),
                                        //     filterAll: true
                                        // },
                                        {
                                            Header: "Direccion de Llegada",
                                            id:"DireccionLlegada",
                                            accessor: "DireccionLlegada",
                                            width:200,
                                            accessor: d => d.DireccionLlegada,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["DireccionLlegada"] }),
                                            filterAll: true
                                        }
                                        ,
                                        ]
                                    },
                                ]}
                                 defaultPageSize={5}
                                //pageSize={10}
                                className="-striped -highlight"
                                // Text de paginación
                                previousText= 'Anterior'
                                nextText= 'Siguiente'
                                loadingText= 'Cargando...'
                                noDataText= 'No se encontraron registros'
                                pageText= 'Página'
                                ofText= 'de'
                                rowsText= 'filas'                        
                                pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                                />
                            
                        </div>
                    </div>
                </div>
                </React.Fragment>
            )
    }

}

export default Empresas;