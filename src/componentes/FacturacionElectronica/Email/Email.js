import React from 'react';
import "./stylusemail.css";
import { modules } from "react-data-export";

function createObjMail(data){

      var nombreComprobante="";
    
      if(data.CodTipoComprobante ==='03'){
        nombreComprobante="BOLETA ELECTRÓNICA"
      }else{
        nombreComprobante="FACTURA ELECTRÓNICA"
      }

    
    // CONSTRUYENTO DEL CONTENIDO
    //----------------------------------------------------------------
    var cont_html = `
                  <!DOCTYPE html>
                  <html>
                    <head>
                        <meta charset='utf-8'>
                        <meta http-equiv='X-UA-Compatible' content='IE=edge'>
                        <title>Correo</title>
                        <meta name='viewport' content='width=device-width, initial-scale=1'>
                        <link rel="stylesheet" href="stylusemail.css">
                    </head>
                    <body>
                      <div className="email">
                        <div>
                          <h3>${nombreComprobante} N° ${data.Serie}-${data.NumeroComprobante}</h3>
                          <p>Estimados: ${data.RazonSocial}</p>
                          <p>Se adjunta en este mensaje:</p>
                          <ul>
                              <li type="square">${nombreComprobante} N° ${data.Serie}-${data.NumeroComprobante}</li>
                              <li type="square">Fecha Emisión: ${data.FechaEmision}</li>
                              <li type="square">Total: ${data.Total}</li>
                          </ul>
                        </div>
                        <div>
                          <p>También puede ver el documento visitando este link:</p>
                          <button className="main_button">Ver ${nombreComprobante}</button>
                        </div>
                        <p>Atentamente,<br>${data.Sucursal}<br>RUC ${data.Ruc}</p>
                        <div className="logo">
                          <img src="20601756103.jpeg" alt=""/>
                        </div>
                      </div>
      
                    </body>
                  </html>
      `;
    // OBTENER DATOS DE EMPRESA EMISORA
    //----------------------------------------------------------------



    // CONSTRUYENTO EL OBJETO EMAIL
    //----------------------------------------------------------------
    var objMail = {
        host: 'mail.mifacturaperu.com',
        port: 465,
        usuario : 'facturas@mifacturaperu.com',
        clave : 'facturas$$.', 
        emailorigen : `"${data.Sucursal}" <facturas@mifacturaperu.com>`,
        emaildestino : `"${data.RazonSocial}" <${data.CorreoElectronico}>`,
        cc : "",
        cco : "leacing@gmail.com, leacing@hotmail.com",
        asunto : data.CodTipoComprobante ==='01'? `Factura Electrónica N° ${data.Serie}-${data.NumeroComprobante}`: `Boleta Electrónica N° ${data.Serie}-${data.NumeroComprobante}` ,
        contenido_html : cont_html,
        adjuntos: [
          /* archivo XML */
          {
            filename: `${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.NumeroComprobante}.xml`,
            path: `${process.env.REACT_APP_API_FACTURADOR_URL}/descargas/xml/${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.NumeroComprobante}`
          },
          /* archivo CDR */
          {
            filename: `R-${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.NumeroComprobante}.zip`,
            path: `${process.env.REACT_APP_API_FACTURADOR_URL}/descargas/cdr/${data.Ruc}-${data.CodTipoComprobante}-${data.Serie}-${data.NumeroComprobante}`
          }
        ]
      }

      return objMail
}

export default createObjMail