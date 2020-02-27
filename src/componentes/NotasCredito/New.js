import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BotonLetras } from '../Plantillas/Botones';
import useFetch from '../../helpers/useFetch';
import MostrarCampo from '../MostrarCampo';
import { RUC, DNI, CARNE_EXTRANJERIA, PASAPORTE, GENERICO, CEDULA_DIPLOMATICA_IDENTIDAD } from '../../Global';
import apiFetch from '../../helpers/apiFetch';
import Notify from '../Notify';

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

        const [[{Serie, NumeroComprobante, IdRegistroVenta: _IdRegistroVenta}]] = data_tables
        Notify(`Nota de Crédito "${Serie}-${NumeroComprobante}" creada exitosamente para el comprobante ${_IdRegistroVenta}`)
    }

    return (
        <div className="container d-flex flex-column justify-content-center align-items-center">
            <div className="d-flex justify-content-center align-items-center mt-5">
                <BotonLetras onClick={handleAnular} >Anular</BotonLetras>
                <BotonLetras disabled>Devolucion Parcial</BotonLetras>
                <BotonLetras disabled>Descuento por Item</BotonLetras>
                <BotonLetras disabled>Descuento Global</BotonLetras>
            </div>
            { venta && (
                <div className="mt-5">
                    <MostrarCampo label="RazonSocial:" value={venta.RazonSocial} />
                    <MostrarCampo label={`${venta.TipoDocumento}:`} value={venta.NroTipoDocumento} />
                    <MostrarCampo label="Comprobante:" value={`${venta.Serie}-${venta.NumeroComprobante}`} />
                    <MostrarCampo label="Total:" value={venta.Total} />
                    <div className="text-center"><BotonLetras to={`/detalleregistroventas/${IdRegistroVenta}`}>Ver Comprobante</BotonLetras></div>
                </div>
            )}
        </div>
    )
}

export default New;