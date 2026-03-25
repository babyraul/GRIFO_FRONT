import React, { useState, useCallback, useMemo } from "react";
import "react-moment";
import moment from "moment";
import ReactTable from "react-table";
import matchSorter from "match-sorter";
import PropTypes from "prop-types";
import './MovimientosConAI.css'

// Constantes de estilo
const PRIMARY_COLOR = "rgb(53, 96, 90)";
const SECONDARY_COLOR = "rgb(1, 165, 156)";
const LIGHT_COLOR = "rgba(53, 96, 90, 0.08)";

// Mapeo de códigos de tipo de documento SUNAT a descripciones
const TIPO_DOC_MAP = {
    "01": "FACTURA",
    "03": "BOLETA",
    "07": "NOTA DE CRÉDITO",
    "08": "NOTA DE DÉBITO",
    "09": "GUÍA DE REMISIÓN"
};

const obtenerTipoDocDescripcion = (codigo) => {
    return TIPO_DOC_MAP[codigo] || codigo;
};

/**
 * MovimientosConAI - Sistema de reconciliación de compras SIRE SUNAT
 * Integra datos de SUNAT con el sistema interno de compras
 */
const MovimientosConAI = ({ usuario_id = 1, empresa_id = 1 }) => {
    // === ESTADO GENERAL ===
    const [periodo, setPeriodo] = useState(moment().format("YYYY-MM"));
    const [compras, setCompras] = useState([]);
    const [loadingCompras, setLoadingCompras] = useState(false);
    const [errorCompras, setErrorCompras] = useState("");
    const [registroEnCurso, setRegistroEnCurso] = useState(new Set());

    // === CONVERSIÓN DE PERÍODO ===
    const convertirPeriodo = useCallback((mesFormato) => {
        if (!mesFormato || mesFormato.length !== 7) return null;
        return mesFormato.replace("-", "");
    }, []);

    // === CONSULTAR COMPRAS SUNAT ===
    const consultarComprasSunat = useCallback(async () => {
        const periodoConvertido = convertirPeriodo(periodo);
        
        if (!periodoConvertido) {
            setErrorCompras("Formato de período inválido");
            return;
        }

        setLoadingCompras(true);
        setErrorCompras("");

        try {
            const response = await fetch(`/api/sire/sunat/compras/${periodoConvertido}`);
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Error al consultar SUNAT");
            }

            // Extraer compras (data.data o data.compras) y mapear tipo_doc
            const comprasData = (data.data || data.compras || []).map(compra => ({
                ...compra,
                tipo_doc_descripcion: obtenerTipoDocDescripcion(compra.tipo_doc)
            }));

            setCompras(comprasData);
        } catch (error) {
            console.error("Error consultando SUNAT:", error);
            setErrorCompras(error.message || "Error al conectar con SUNAT");
            setCompras([]);
        } finally {
            setLoadingCompras(false);
        }
    }, [periodo, convertirPeriodo]);

    // === REGISTRAR COMPRA EN SISTEMA INTERNO ===
    const registrarCompra = useCallback(async (compra) => {
        const compraKey = `${compra.tipo_doc}-${compra.serie}-${compra.numero}`;
        setRegistroEnCurso(prev => new Set([...prev, compraKey]));

        try {
            const response = await fetch("/api/compras/registrar-desde-sire", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sire_data: compra,
                    usuario_id,
                    empresa_id,
                    fecha_registro: new Date().toISOString()
                })
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Error al registrar compra");
            }

            console.log("✓ Compra registrada exitosamente:", compraKey);
            // Re-consultar para actualizar
            setTimeout(() => consultarComprasSunat(), 1000);
        } catch (error) {
            console.error("✗ Error registrando compra:", error);
            alert(error.message || "Error al registrar compra");
        } finally {
            setRegistroEnCurso(prev => {
                const nuevo = new Set(prev);
                nuevo.delete(compraKey);
                return nuevo;
            });
        }
    }, [usuario_id, empresa_id, consultarComprasSunat]);

    // === FORMATEAR MONEDA ===
    const formatearMoneda = useCallback((valor, moneda) => {
        const safeCurrency = moneda === "USD" ? "USD" : "PEN";
        const num = Number(valor || 0);

        return new Intl.NumberFormat("es-PE", {
            style: "currency",
            currency: safeCurrency,
            minimumFractionDigits: 2,
        }).format(num);
    }, []);

    // === CALCULAR RESUMEN ===
    const resumen = useMemo(() => {
        const totalRegistros = compras.length;

        const totalPEN = compras
            .filter(item => item.moneda === "PEN")
            .reduce((acc, item) => acc + Number(item.total || 0), 0);

        const totalUSD = compras
            .filter(item => item.moneda === "USD")
            .reduce((acc, item) => acc + Number(item.total || 0), 0);

        return {
            totalRegistros,
            totalPEN,
            totalUSD,
            promedio: totalRegistros > 0 ? (totalPEN + totalUSD) / totalRegistros : 0
        };
    }, [compras]);

    // === RENDER: Cards de Resumen ===
    const renderResumen = () => {
        const cardStyle = {
            border: `1px solid ${LIGHT_COLOR}`,
            borderLeft: `5px solid ${SECONDARY_COLOR}`,
            borderRadius: "10px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
            background: "transparent",
        };

        const titleStyle = {
            color: PRIMARY_COLOR,
            fontSize: "0.8rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.3px",
        };

        const valueStyle = {
            color: SECONDARY_COLOR,
            fontSize: "1.25rem",
            fontWeight: 700,
            marginBottom: 0,
        };

        return (
            <div className="row mb-4">
                <div className="col-md-3 col-sm-6 mb-3">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body py-3">
                            <div style={titleStyle}>
                                <i className="fas fa-receipt me-1"></i>Total SUNAT
                            </div>
                            <p style={valueStyle}>{resumen.totalRegistros}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-3">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body py-3">
                            <div style={titleStyle}>
                                <i className="fas fa-money-bill me-1"></i>Monto (PEN)
                            </div>
                            <p style={valueStyle}>{formatearMoneda(resumen.totalPEN, "PEN")}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-3">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body py-3">
                            <div style={titleStyle}>
                                <i className="fas fa-money-bill-wave me-1"></i>Monto (USD)
                            </div>
                            <p style={valueStyle}>{formatearMoneda(resumen.totalUSD, "USD")}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-3">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body py-3">
                            <div style={titleStyle}>
                                <i className="fas fa-chart-line me-1"></i>Promedio
                            </div>
                            <p style={valueStyle}>{formatearMoneda(resumen.promedio, "PEN")}</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // === RENDER: Tabla de Compras ===
    const renderTablaCompras = () => {
        const columns = [
            {
                columns: [
                    {
                        Header: "Fecha",
                        id: "fecha_emision",
                        accessor: d => d.fecha_emision,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["fecha_emision"] }),
                        filterAll: true,
                        width: 120
                    },
                    {
                        Header: "Tipo Doc",
                        id: "tipo_doc_descripcion",
                        accessor: d => d.tipo_doc_descripcion,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["tipo_doc_descripcion"] }),
                        filterAll: true,
                        width: 140
                    },
                    {
                        Header: "Serie",
                        id: "serie",
                        accessor: d => d.serie,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["serie"] }),
                        filterAll: true,
                        width: 100
                    },
                    {
                        Header: "Número",
                        id: "numero",
                        accessor: d => d.numero,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["numero"] }),
                        filterAll: true,
                        width: 130
                    },
                    {
                        Header: "RUC Proveedor",
                        id: "ruc_proveedor",
                        accessor: d => d.ruc_proveedor,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["ruc_proveedor"] }),
                        filterAll: true,
                        width: 140
                    },
                    {
                        Header: "Razón Social",
                        id: "razon_social",
                        accessor: d => d.razon_social,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["razon_social"] }),
                        filterAll: true
                    },
                    {
                        Header: "Total",
                        id: "total",
                        accessor: d => Number(d.total || 0),
                        Cell: props => <div className="text-right">{formatearMoneda(props.original.total, props.original.moneda)}</div>,
                        width: 130
                    },
                    {
                        Header: "Moneda",
                        id: "moneda",
                        accessor: d => d.moneda,
                        filterMethod: (filter, rows) => matchSorter(rows, filter.value, { keys: ["moneda"] }),
                        filterAll: true,
                        width: 100
                    },
                    {
                        Header: "Acción",
                        id: "accion",
                        accessor: d => d,
                        Cell: props => {
                            const compra = props.original;
                            const compraKey = `${compra.tipo_doc}-${compra.serie}-${compra.numero}`;
                            const enCurso = registroEnCurso.has(compraKey);
                            
                            return (
                                <button
                                    className="btn btn-sm"
                                    style={{
                                        backgroundColor: SECONDARY_COLOR,
                                        color: "white",
                                        border: "none",
                                        borderRadius: "4px",
                                        padding: "6px 10px"
                                    }}
                                    onClick={() => registrarCompra(compra)}
                                    disabled={enCurso}
                                    title="Registrar compra en sistema"
                                >
                                    {enCurso ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                            Registrando...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-plus me-1"></i>
                                            Registrar
                                        </>
                                    )}
                                </button>
                            );
                        },
                        sortable: false,
                        filterable: false,
                        width: 150
                    }
                ]
            }
        ];

        if (!compras.length) {
            return (
                <div className="text-center py-5">
                    <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                    <p className="text-muted">No se encontraron compras para el período seleccionado</p>
                </div>
            );
        }

        return (
            <div className="py-3 reporte-compras-sire-root">
                <div className="card border-0 shadow-sm">
                    <div
                        className="card-header d-flex justify-content-between align-items-center"
                        style={{
                            background: `linear-gradient(90deg, ${PRIMARY_COLOR} 0%, ${SECONDARY_COLOR} 100%)`,
                            color: "#fff",
                        }}
                    >
                        <span className="font-weight-bold">
                            <i className="fas fa-receipt me-2"></i>
                            Detalle de Compras SUNAT
                        </span>
                        <span>{compras.length} compras</span>
                    </div>
                    <div className="card-body p-2" style={{ backgroundColor: "transparent" }}>
                        <ReactTable
                            data={compras}
                            filterable
                            columns={columns}
                            defaultPageSize={10}
                            className="-striped -highlight"
                            previousText="Anterior"
                            nextText="Siguiente"
                            loadingText="Cargando..."
                            noDataText="No se encontraron registros"
                            pageText="Página"
                            ofText="de"
                            rowsText="filas"
                            pageSizeOptions={[10, 20, 25, 50, 100]}
                            minRows={1}
                        />
                    </div>
                </div>
            </div>
        );
    };

    // === RENDER PRINCIPAL ===
    return (
        <section className="ventas-fpay-section-vh">
            <div className="container-fluid px-md-5">
                <div className="mb-2 pt-3">
                    {/* ENCABEZADO */}
                    <h4 className="mt-2 text-center mb-4">
                        <i className="fas fa-sync-alt me-2" style={{ color: SECONDARY_COLOR }}></i>
                        Movimientos de Compras - Reconciliación SUNAT
                    </h4>

                    {/* DISCLAIMER */}
                    <div className="alert alert-info" role="alert">
                        <i className="fas fa-info-circle me-2"></i>
                        <strong>Información:</strong> Los datos que se muestran provienen directamente de SUNAT SIRE. 
                        Puedes registrar automáticamente en tu sistema interno aquellas compras que desees.
                    </div>

                    {/* SELECTOR DE PERÍODO Y BOTÓN CONSULTAR */}
                    <div className="card mb-4">
                        <div className="card-body">
                            <div className="row align-items-end">
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">
                                        <i className="fas fa-calendar-alt me-1"></i>
                                        Seleccionar Período
                                    </label>
                                    <input
                                        type="month"
                                        className="form-control"
                                        value={periodo}
                                        onChange={(e) => setPeriodo(e.target.value)}
                                        disabled={loadingCompras}
                                    />
                                </div>
                                <div className="col-md-8">
                                    <button
                                        className="btn w-100"
                                        style={{ backgroundColor: SECONDARY_COLOR, color: "white" }}
                                        onClick={consultarComprasSunat}
                                        disabled={loadingCompras}
                                    >
                                        {loadingCompras ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Consultando SUNAT...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-search me-2"></i>
                                                Consultar Compras SUNAT
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RESUMEN */}
                    {compras.length > 0 && renderResumen()}

                    {/* MOSTRAR ERRORES */}
                    {errorCompras && (
                        <div className="alert alert-danger" role="alert">
                            <i className="fas fa-exclamation-circle me-2"></i>
                            {errorCompras}
                        </div>
                    )}

                    {/* TABLA DE COMPRAS O MENSAJE INICIAL */}
                    {compras.length === 0 && !loadingCompras && !errorCompras ? (
                        <div className="text-center py-5">
                            <i className="fas fa-search fa-3x text-muted mb-3"></i>
                            <p className="text-muted">
                                Selecciona un período y consulta los datos de SUNAT para comenzar
                            </p>
                        </div>
                    ) : (
                        renderTablaCompras()
                    )}

                    {/* INFORMACIÓN ADICIONAL */}
                    <div className="mt-4 text-center text-muted small">
                        <i className="fas fa-clock me-1"></i>
                        Última actualización: {moment().format("DD/MM/YYYY HH:mm")}
                    </div>
                </div>
            </div>
        </section>
    );
};

MovimientosConAI.propTypes = {
    usuario_id: PropTypes.number,
    empresa_id: PropTypes.number
};

MovimientosConAI.defaultProps = {
    usuario_id: 1,
    empresa_id: 1
};

export default MovimientosConAI;
