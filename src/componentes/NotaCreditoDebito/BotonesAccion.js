import React from "react"
import "./botonesaccion.css"


const BotonesAccion = (props) => {

    let data = props.rowsel;
    let resEnvioSunat = JSON.parse(data.respuestaAnulacionSunat)

    let xml = resEnvioSunat.xmlFirmado && resEnvioSunat.xmlFirmado.length ? resEnvioSunat.xmlFirmado :
        `${process.env.REACT_APP_API_FACTURADOR_URL}/download/xml/${props.rowsel.Ruc}-07-${props.rowsel.SerieCD}-${props.rowsel.NumeroCD}`

    let cdrZip = resEnvioSunat.cdrZip && resEnvioSunat.cdrZip.length ? resEnvioSunat.cdrZip :
        `${process.env.REACT_APP_API_FACTURADOR_URL}/download/cdr/${props.rowsel.Ruc}-07-${props.rowsel.SerieCD}-${props.rowsel.NumeroCD}`
    
    return (
        <div className="w-100 align-content-center">
            <button
                className="btn btn-outline-primary fas fa-file-import mr-2"
                title="enviar SUNAT"
                onClick={
                    () => {
                        props.onclickSendSUNAT(props.rowsel)
                    }
                }
                disabled={props.rowsel.Estado === 'ACEPTADA'}
            />
            <a
                className="btn btn-outline-success fas fa-download mr-2"
                title="descarga xml"
                target="_blank"
                href={xml}
            />
            <a
                className="btn btn-outline-success fas fa-file-archive mr-2"
                title="descarga cdr"
                target="_blank"
                href={cdrZip}
            />
            <button
                className="btn btn-outline-danger fas fa-file-pdf mr-2"
                title="descarga pdf"
                onClick={
                    () => {
                        props.downloadPDF(props.rowsel)
                    }
                }
            />
            <button
                className="btn btn-outline-info fas fa-envelope-open-text mr-2"
                title="enviar correo electrónico"
                onClick={
                    () => {
                        props.enviarCorreo(props.rowsel)
                    }
                }
                disabled={props.rowsel.Estado !== 'ACEPTADA'}
            />

        </div>
    )
}

export default BotonesAccion
