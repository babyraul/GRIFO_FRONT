import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import ReactTable from "react-table";
import { decimalAdjust } from "../../Global";
import { EditableNumericInput, EditableSelect } from './Inputs';
import moment from 'moment';

function IngresoTable(props) {
    const [rows, setRows] = useState([]);
    const [visibleRows, setVisibleRows] = useState(5);

    useEffect(() => {
        if (props.data) {
            setRows(props.data.sort((a, b) => a.label.toLowerCase().localeCompare(b.label.toLowerCase())));
            setVisibleRows(5);
        }
    }, [props.data]);

    const showMoreRows = () => {
        setVisibleRows(prevVisible => prevVisible + 5);
    };

    const displayedRows = rows.slice(0, visibleRows);
    
    const hasMoreRows = rows.length > visibleRows;

    const handleValueChange = useCallback((item, fieldName, newValue) => {
        if (props.handleValueChange) {
            props.handleValueChange(item, fieldName, newValue);
        }
    }, [props.handleValueChange]);

    const calculateTotal = useCallback((cantidad, precioCosto) => {
        return decimalAdjust('floor', cantidad * precioCosto, -2);
    }, []);

    const calculateUtilidadBruta = useCallback((cantidad, precioVenta, precioCosto, bonificado = 0) => {
        const totalVenta = cantidad * precioVenta;
        const totalCosto = cantidad * precioCosto;
        const bonificadoCosto = bonificado * precioCosto;
        return decimalAdjust('floor', totalVenta - totalCosto - bonificadoCosto, -2);
    }, []);

    const columns = useMemo(() => [
        {
            Header: "Producto",
            accessor: "label",
            minWidth: 200,
            Cell: row => (
                <div style={{ fontWeight: 'bold' }}>
                    {row.value}
                </div>
            )
        },
        {
            Header: "Tipo Transacción",
            accessor: "idTipoTransaccion",
            minWidth: 150,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableSelect
                        item={row.original}
                        initialValue={row.value}
                        onValueChange={handleValueChange}
                        fieldName="idTipoTransaccion"
                        options={props.tiposTransaccion.map(item => ({
                            value: item.IdTipoTransaccionAlmacen,
                            label: item.DescripcionCorta
                        }))}
                    />
                </div>
            )
        },
        {
            Header: "Cod. Lote",
            accessor: "CodLote",
            minWidth: 200,
            hidden: !props.sucursal.Abastecimiento,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableSelect
                        item={row.original}
                        initialValue={row.value}
                        onValueChange={handleValueChange}
                        fieldName="CodLote"
                        options={(row.original.CodigosLote || []).map(item => ({
                            value: item.IdLote,
                            label: `${item.Codigo} - F.V: ${moment(item.FechaVencimiento).format("DD/MM/YYYY")}`
                        }))}
                    />
                </div>
            )
        },
        {
            Header: "Cantidad",
            accessor: "Cantidad",
            minWidth: 50,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableNumericInput
                        item={row.original}
                        initialValue={row.value}
                        onValueChange={handleValueChange}
                        fieldName="Cantidad"
                        step="1"
                        min="0"
                    />
                </div>
            )
        },
    ], [handleValueChange, calculateTotal, calculateUtilidadBruta]);

    return (
        <div>
            <ReactTable
                data={displayedRows}
                disabled={false}
                columns={columns}
                defaultPageSize={Math.max(displayedRows.length, 1)}
                pageSize={displayedRows.length}
                showPagination={false}
                style={{
                    height: "auto",
                    width: "100%",
                    fontSize: "13px"
                }}
                className="-striped -highlight"
                minRows={0}
            />
        </div>
    );
}

export default IngresoTable;
