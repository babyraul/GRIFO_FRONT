import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import ReactTable from "react-table";
import { decimalAdjust } from "../../Global";

const EditableInput = React.memo(({ item, initialValue, onValueChange, fieldName, step = "0.01", min = "0" }) => {
    const [localValue, setLocalValue] = useState(initialValue);
    const [isPending, setIsPending] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setLocalValue(initialValue);
    }, [initialValue]);

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, parseFloat(newValue) || 0);
            setIsPending(false);
        }, 1000);
    }, [item, onValueChange, fieldName]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <input
                type="number"
                value={localValue}
                onChange={handleChange}
                style={{
                    width: '80px',
                    textAlign: 'right',
                    border: isPending ? '1px solid #ffa500' : '1px solid #ccc',
                    borderRadius: '3px',
                    padding: '2px 4px',
                    fontSize: '13px',
                    backgroundColor: isPending ? '#fff8e1' : 'white',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease'
                }}
                step={step}
                min={min}
            />
            {isPending && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-20px',
                        transform: 'translateY(-50%)',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: '2px solid #ffa500',
                        borderTop: '2px solid transparent',
                        animation: 'spin 1s linear infinite'
                    }}
                />
            )}
            <style>
                {`
                    @keyframes spin {
                        0% { transform: translateY(-50%) rotate(0deg); }
                        100% { transform: translateY(-50%) rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
});

const EditableSelect = React.memo(({ item, initialValue, onValueChange, fieldName, options }) => {
    const [localValue, setLocalValue] = useState(initialValue);
    const [isPending, setIsPending] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setLocalValue(initialValue);
    }, [initialValue]);

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, parseFloat(newValue) || 0);
            setIsPending(false);
        }, 1000);
    }, [item, onValueChange, fieldName]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <select className="form-control w-100" value={localValue} onChange={handleChange}>
                {options.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
        </div>
    );
});

function MovimientoAlmacenTable(props) {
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
            minWidth: 250,
            Cell: row => (
                <div style={{ fontWeight: 'bold' }}>
                    {row.value}
                </div>
            )
        },
        {
            Header: "Tipo Transacción",
            accessor: "idTipoTransaccion",
            maxWidth: 100,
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
            Header: "Cantidad",
            accessor: "Cantidad",
            maxWidth: 100,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableInput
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
        {
            Header: "Porcentaje",
            accessor: "Porcentaje",
            maxWidth: 100,
            Cell: row => {
                const porcentaje = row.original.PrecioCosto && row.original.PrecioCosto !== 0
                    ? Number((((row.original.PrecioVenta - row.original.PrecioCosto) / row.original.PrecioCosto) * 100).toFixed(2))
                    : 0;
                return (
                    <div style={{ textAlign: "right" }}>
                        {porcentaje} %
                    </div>
                )
            }
        },
        {
            Header: "P. Costo",
            accessor: "PrecioCosto",
            maxWidth: 100,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableInput
                        item={row.original}
                        initialValue={row.value || 0}
                        onValueChange={handleValueChange}
                        fieldName="PrecioCosto"
                        step="0.01"
                        min="0"
                    />
                </div>
            )
        },
        {
            Header: "P. Venta",
            accessor: "PrecioVenta",
            maxWidth: 100,
            Cell: row => (
                <div style={{ textAlign: "right" }}>
                    <EditableInput
                        item={row.original}
                        initialValue={row.value || 0}
                        onValueChange={handleValueChange}
                        fieldName="PrecioVenta"
                        step="0.01"
                        min="0"
                    />
                </div>
            )
        },
        {
            Header: "Total",
            accessor: "Total",
            maxWidth: 100,
            Cell: row => {
                const cantidad = row.original.Cantidad || 0;
                const precioCosto = row.original.PrecioCosto || 0;
                const total = calculateTotal(cantidad, precioCosto);
                return (
                    <div style={{ textAlign: "right", fontWeight: 'bold' }}>
                        {total}
                    </div>
                );
            }
        },
        {
            Header: "U. BRUTA",
            accessor: "UtilidadBruta",
            maxWidth: 100,
            Cell: row => {
                const cantidad = row.original.Cantidad || 0;
                const precioVenta = row.original.PrecioVenta || 0;
                const precioCosto = row.original.PrecioCosto || 0;
                const bonificado = row.original.Bonificado || 0;
                const utilidadBruta = calculateUtilidadBruta(cantidad, precioVenta, precioCosto, bonificado);
                return (
                    <div style={{ 
                        textAlign: "right", 
                        fontWeight: 'bold',
                        color: utilidadBruta >= 0 ? '#28a745' : '#dc3545'
                    }}>
                        {utilidadBruta}
                    </div>
                );
            }
        }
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
            {hasMoreRows && (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '15px 0',
                    borderTop: '1px solid #e9ecef'
                }}>
                    <button
                        onClick={showMoreRows}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            transition: 'background-color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
                    >
                        Mostrar más ({Math.min(5, rows.length - visibleRows)} más)
                    </button>
                </div>
            )}
        </div>
    );
}

export default MovimientoAlmacenTable;
