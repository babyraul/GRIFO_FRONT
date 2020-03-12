import React, { useState, useEffect } from 'react';
import ReactTable from "react-table";
import "react-table/react-table.css";
import { simpleReactTableColumn } from '../../helpers/funcionesGlobales';
import useApiFetch from '../../helpers/useApiFetch';
import { BotonPDF } from '../Plantillas/Botones';
import printA4 from '../../helpers/A4';
import apiFetch from '../../helpers/apiFetch';

const useNotaCredito = () => {
    const [notasCreditos, setNotasCreditos] = useState(null);
    const data_tables = useApiFetch("/api/notacredito/anulacion");
    useEffect(() => {
        if (!data_tables) return
        const notasCreditosRaw = data_tables[0];
        setNotasCreditos(
            notasCreditosRaw.map(notaCredito => {
                const {IdNotaCreditoAnulacion, FechaEmision, Serie, NumeroComprobante, Motivo, Estado, RDSerie, RDNumeroComprobante} = notaCredito
                return {
                    IdNotaCreditoAnulacion,
                    FechaEmision,
                    Comprobante: `${Serie}-${NumeroComprobante}`,
                    Motivo,
                    Estado,
                    RDComprobante: `${RDSerie}-${RDNumeroComprobante}`,
                }
            })
        )
    }, [data_tables])

    return notasCreditos;
}

const handleVerPdfBuilder = IdNotaCreditoAnulacion => async () => {

    const {data_tables, error} = await apiFetch(`/api/notacredito/anulacion/${IdNotaCreditoAnulacion}`);
    if (error) return;
    const [[notaCreditoHeader], [registroVenta], detalleVenta] = data_tables;
    const notaCredito = {
        ...registroVenta,
        ...notaCreditoHeader,
        ComprobanteModificado: `${registroVenta.Serie} - ${registroVenta.NumeroComprobante}`,
        TipoComprobante: "Nota de Crédito",
        CodigoTipoComprobante: 7
    }
    printA4(detalleVenta, notaCredito);
}

const List = () => {
    const notasCreditos = useNotaCredito()

    const columns = [
        // simpleReactTableColumn("IdNotaCreditoAnulacion"),
        // simpleReactTableColumn("IdRegistroVenta"),
        simpleReactTableColumn("FechaEmision", "Fecha de Emision"),
        simpleReactTableColumn("Comprobante"),
        simpleReactTableColumn("Motivo"),
        simpleReactTableColumn("Estado"),
        simpleReactTableColumn("RDComprobante","Comprobante Modificado"),


        // Columna donde están los botones para editar y eliminar usuario
        {
            Header: "Opciones",
            filterable: false,
            Cell: (f) => {
                return (
                    <div className="d-flex justify-content-center">
                        <BotonPDF onClick={handleVerPdfBuilder(f.original.IdNotaCreditoAnulacion)} />
                    </div>
                );
            },
            style: { alignSelf: "center"}
        },
    ]

    // if (Rol) return <Form {...{setRol, Rol}} />

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-end mb-3">
                {/* <BotonLetras onClick={ ()=>setRol({Nombre:"", Empresas:[]}) }>
                    <i className="fa fa-plus"/> Nuevo Rol
                </BotonLetras> */}
            </div>

            { notasCreditos &&
                <ReactTable
                    data={notasCreditos}
                    columns={columns}
                    filterable
                />
            }
        </div>
    )
}


export default List;