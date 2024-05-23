import React, { useRef, useEffect, useMemo, useState } from 'react';
import { notificarError, notificarMsg } from '../Almacenes/AlmacenNotify';


export function EnvioOperadorMasivo(props) {
    const invoices = useMemo(() => props.invoices.filter(x => ['Pendiente', 'Rechazado'].includes(x.EstadoCE) ), [props.invoices]);
    const [counter, setCounter] = useState(-1);
    const [errorCounter, setErrorCounter] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (invoices.length === 0) {
            setCounter(-1);
            setIsLoading(false);
            setErrorCounter(0);
            return;
        }

        if (counter < 0) {
            return;
        }

        if (errorCounter >= 5) {
            setCounter(-1);
            setIsLoading(false);
            notificarError("En este momento no es posible enviar los comprobantes al operador. Intente luego.")

            props.onCompleted();
            return;
        }

        if (counter >= invoices.length) {
            setCounter(-1);
            setIsLoading(false);
            
            notificarMsg(`Los comprobantes han sido enviados. Enviados: ${invoices.length - errorCounter}, Con error: ${errorCounter} `)

            props.onCompleted();
            return;
        }

        sendOnce(invoices[counter]);
    }, [counter]);

    const delay = (t) => new Promise(resolve => setTimeout(() => resolve(), t));

    const start = async () => {
        setCounter(0);
        setErrorCounter(0);
        setIsLoading(true);
    }

    const sendOnce = async (invoice) => {
        let timeForDelay = 150;

        try {
            const req = fetch(`/api/configFactElectronica/ce/${invoice.IdRegistroVenta}`)

            if (!req.ok) {
                throw new Error(`Ocurrió un error al enviar el comprobante: ${invoice.Serie}-${invoice.NumeroComprobante}`)
            }

            const { ok, timeout, error } = await req.json();

            if (timeout) {
                throw new Error(`El envio del comprobante: ${invoice.Serie}-${invoice.NumeroComprobante}, ha tardado más de lo esperado.`)
            }

            if (!ok) {
                throw new Error(`No se pudo enviar el comprobante: ${invoice.Serie}-${invoice.NumeroComprobante}.`)
            }
        } catch (e) {
            notificarError(e.message);
            timeForDelay = 1_500;
            setErrorCounter(errorCounter => errorCounter + 1);
        }
        
        await delay(timeForDelay);
        setCounter(counter => counter + 1);
    }

    if (invoices.length == 0) {
        return null;
    }

    return <>
        <button disabled={isLoading} onClick={start} className={`btn btn-outline-secondary btn-verde-mfp ${props.className}`}>
            {isLoading ? `Enviando ${counter + 1}/${invoices.length}` : 'Enviar a operador'}
        </button>
    </>
}
