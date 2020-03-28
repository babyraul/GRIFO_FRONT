import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BotonLetras, BotonLetrasVerdeOscuro } from '../Plantillas/Botones';
import useFetch from '../../helpers/useFetch';
import { CampoVer } from '../Campos';
import { RUC, DNI, CARNE_EXTRANJERIA, PASAPORTE, GENERICO, CEDULA_DIPLOMATICA_IDENTIDAD } from '../../Global';
import apiFetch from '../../helpers/apiFetch';
import Notify from '../Notify';
import printA4 from '../../helpers/A4';

const New = () => {
    const { IdRegistroVenta } = useParams();
    const respuesta = useFetch(`/api/ventas/get/${IdRegistroVenta}`);
    const [venta, setVenta] = useState(null);
    useEffect( () => {
        if (!respuesta) return
        const {respuesta: [RegistroVenta]} = respuesta
        switch (RegistroVenta.CodigoDocumentoCliente) {
            case RUC:                           RegistroVenta.TipoDocumento = "RUC"; break;
            case DNI:                           RegistroVenta.TipoDocumento = "DNI"; break;
            case CARNE_EXTRANJERIA:             RegistroVenta.TipoDocumento = "Carne de extranjeria"; break;
            case PASAPORTE:                     RegistroVenta.TipoDocumento = "Pasaporte"; break;
            case GENERICO:                      RegistroVenta.TipoDocumento = "Generico"; break;
            case CEDULA_DIPLOMATICA_IDENTIDAD:  RegistroVenta.TipoDocumento = "Cedula diplomatica de identidad"; break;
            default:                            RegistroVenta.TipoDocumento = "Numero de documento"; break;
        }
        setVenta(RegistroVenta)
    }, [respuesta]);

    const handleAnular = async () => {
        const {data_tables, error} = await apiFetch(`/api/notacredito/anulacion/${IdRegistroVenta}`, ['_estado_notaCreditoAnulacion_insert'], {method: "POST"} )
        if (error) return

        const [[notaCreditoHeader], [registroVenta], detalleVenta] = data_tables;
        Notify(`Nota de Crédito "${notaCreditoHeader.Serie}-${notaCreditoHeader.NumeroComprobante}" creada exitosamente para el comprobante "${registroVenta.Serie}-${registroVenta.NumeroComprobante}"`);
        const notaCredito = {
            ...registroVenta,
            ...notaCreditoHeader,
            ComprobanteModificado: `${registroVenta.Serie} - ${registroVenta.NumeroComprobante}`,
            TipoComprobante: "Nota de Crédito",
            CodigoTipoComprobante: 7
        }
        printA4(detalleVenta, notaCredito);
    }

    return (
        <div className="container d-flex flex-column justify-content-center align-items-center">
             <div className="d-flex justify-content-end align-items-center mt-5">
                <BotonLetrasVerdeOscuro className="m-2" onClick={handleAnular} >Anular</BotonLetrasVerdeOscuro>

                {/* Comentado hasta que funcionen */}
                
                {/* <BotonLetras className="m-2" disabled>Devolucion Parcial</BotonLetras>
                <BotonLetras className="m-2" disabled>Descuento por Item</BotonLetras>
                <BotonLetras className="m-2" disabled>Descuento Global</BotonLetras> */}
            </div>
            { venta && (
                <div className="my-4">
                    <CampoVer label="RazonSocial:" value={venta.RazonSocial} />
                    <CampoVer label={`${venta.TipoDocumento}:`} value={venta.NroTipoDocumento} />
                    <CampoVer label="Comprobante:" value={`${venta.Serie}-${venta.NumeroComprobante}`} />
                    <CampoVer label="Total:" value={venta.Total} />
                    <div className="text-center"><BotonLetras to={`/detalleregistroventas/${IdRegistroVenta}`}>Ver más detalles del comprobante</BotonLetras></div>
                </div>
            )}
           
        </div>
    )
}

export default New;