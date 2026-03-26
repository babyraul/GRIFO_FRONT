import React, { useMemo, useCallback } from "react";
import PropTypes from "prop-types";

// Constantes de estilo
const PRIMARY_COLOR = "rgb(53, 96, 90)";
const SECONDARY_COLOR = "rgb(1, 165, 156)";
const LIGHT_COLOR = "rgba(53, 96, 90, 0.08)";

/**
 * ResumenComprasSunat - Componente para mostrar estadísticas y cards de resumen
 * Responsabilidades:
 * - Calcular totales por moneda
 * - Calcular promedio
 * - Renderizar cards de estadísticas
 */
const ResumenComprasSunat = ({ compras = [] }) => {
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
    const renderCards = () => {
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

    if (compras.length === 0) {
        return null;
    }

    return renderCards();
};

ResumenComprasSunat.propTypes = {
    compras: PropTypes.arrayOf(
        PropTypes.shape({
            moneda: PropTypes.string,
            total: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        })
    )
};

ResumenComprasSunat.defaultProps = {
    compras: []
};

export default ResumenComprasSunat;
