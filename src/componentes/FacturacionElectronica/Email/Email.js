import React from 'react';
import "./stylusemail.css";
import { modules } from "react-data-export";

function createObjMail(data){
    
    // CONSTRUYENTO DEL CONTENIDO
    //----------------------------------------------------------------
    var cont_html =  (data) => {
      var nombreComprobante="";
      if(data.CodTipoComprobante ==='03'){
        nombreComprobante="BOLETA ELECTRÓNICA"
      }else{
        nombreComprobante="FACTURA ELECTRÓNICA"
      }
      
      return(
            <div className="email">
              <div>
                <h3>{nombreComprobante} N°{data.Serie}-{data.Nro}</h3>
                <p>Estimados: {data.RazonSocial}</p>
                <p>Se adjunta en este mensaje:</p>
                <ul>
                    <li type="square">{nombreComprobante} N°{data.Serie}-{data.Nro}</li>
                    <li type="square">Fecha Emisión: {data.FechaEmision}</li>
                    <li type="square">Total: {data.Total}</li>
                </ul>
              </div>
              <div>
                <p>También puede ver el documento visitando este link:</p>
                <button className="main_button">Ver {nombreComprobante}</button>
              </div>
              <div className="logo">
                <img src="20601756103.jpeg" alt=""/>
              </div>
            </div>
        )
    }

    // OBTENER DATOS DE EMPRESA EMISORA
    //----------------------------------------------------------------



    // CONSTRUYENTO EL OBJETO EMAIL
    //----------------------------------------------------------------
    var objMail = {
        host: 'mail.mifacturaperu.com',//'66.tentu.com',
        port: 465,//25,
        servicio : "gmail",
        usuario : 'facturas@mifacturaperu.com', //'laquino@concesionariosac.com',
        clave : 'facturas$$.', //"311220*Lam*",
        emailorigen : '"Mi Factura Perúuuuuuuuuuuuuuuuuuuuuuuuu" <facturas@mifacturaperu.com>',
        // emaildestino : '"Deivy Lara" <deivylara@gmail.com>',
        emaildestino : '"Luis" <laquino@concesionariosac.com>',
        // var emaildestino = 'yuliethdotcom@gmail.com,leacing@gmail.com,antony@contatrib.com,wernher@contatrib.com,marcodagostini@contatrib.com,';
        cc : "leacing@gmail.com, leacing@hotmail.com",
        cco : "",
        // cco : "leacing@hotmail.com, laquino@concesionariosac.com ",
        asunto : data.CodTipoComprobante ==='01'? `Factura Electrónica N°${data.Serie}-${data.NumeroComprobante}`: `Boleta Electrónica N°${data.Serie}-${data.NumeroComprobante}` ,
        contenido_html : cont_html,
        // adjuntos: [
        //   /* archivo XML */
        //   {
        //     filename: `${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.Nro}.xml`,
        //     path: `../pruebas/20601756103-01-F001-0000055.xml`
        //   },
        //   /* archivo CDR */
        //   {
        //     filename: `R-${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.Nro}.zip`,
        //     path: `../pruebas/R-20601756103-01-F001-0000055.zip`
        //   }
        // ]
      }

      return objMail
}

function createObjMail1(data){
  var objetoMail = {
    host: 'mail.mifacturaperu.com',//'66.tentu.com',
    port: 465,//25,
    usuario : 'facturas@mifacturaperu.com', //'laquino@concesionariosac.com',
    clave : 'facturas$$.', //"311220*Lam*",
    emailorigen : '"Mi Factura Perú" <facturas@mifacturaperu.com>',
    // emaildestino : '"Deivy Lara" <deivylara@gmail.com>',
    emaildestino : '"Luis" <laquino@concesionariosac.com>',
    cc : "leacing@gmail.com, leacing@hotmail.com",
    cco : "",
    asunto : "Factura Electrónica N°F001-0000055",
    contenido : "Envio de Factura Electrónica N° F001-0000055",
    contenido_html : "<h1>Mi Factura Perú | Factura Electrónica N°F001-0000055</h1><p>Mi primera Factura...wuauuuuu...</p>",
    // adjuntos: [
    //   // {
    //   //   filename: "20601756103-01-F001-0000060.xml",
    //   //   content: new Buffer("<root>Mi primera Factura...wuauuuuu...</root>","utf-8") 
    //   // },
    //   {
    //     filename: "20601756103-01-F001-0000055.xml",
    //     path: "../pruebas/20601756103-01-F001-0000055.xml"
    //   },
    //   {
    //     filename: "R-20601756103-01-F001-0000055.zip",
    //     path: "../pruebas/R-20601756103-01-F001-0000055.zip"
    //   }
    // ]
  }
  return objetoMail
}

export default createObjMail