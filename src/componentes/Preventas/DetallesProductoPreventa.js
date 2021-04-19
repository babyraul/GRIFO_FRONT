import React from "react";


export default class DetallesProductoPreventa extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            Gravado: 0,
            Inafecto: 0,
            Exonerado: 0,
            Gratuitas: 0,
            ICBPERPreventa: 0,
            IGVPreventa: 0,
            IVAP: 0,
            ISC: 0,
            totalMonto: 0,
        };
    }


    render() {
        return (
            <>
                <div className="totals__container">
                    <div className="totals__container--item">
                        {parseFloat(this.state.Gravado) > 0 ?
                            <p>
                                Gravado{" "}
                                <strong>
                                    {this.state.Gravado.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.Inafecto) > 0 ?
                            <p>
                                Inafecto{" "}
                                <strong>
                                    {this.state.Inafecto.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.Exonerado) > 0 ?
                            <p>
                                Exonerado{" "}
                                <strong>
                                    {this.state.Exonerado.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.Gratuitas) > 0 ?
                            <p>
                                Gratuitas{" "}
                                <strong>
                                    {this.state.Gratuitas.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.ICBPERPreventa) > 0 ?
                            <p>
                                ICBPER{" "}
                                <strong>
                                    {this.state.ICBPERPreventa.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.IGVPreventa) > 0 ?
                            <p>
                                IGV{" "}
                                <strong>
                                    {this.state.IGVPreventa.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(this.state.IVAP) > 0 ?
                            <p>
                                IVAP <strong>
                                {this.state.IVAP.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            : null
                        }

                        {parseFloat(this.state.ISC) > 0 ?
                            <p>
                                ISC{" "}
                                <strong>
                                    {this.state.ISC.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="totals__container--item-total">
                            <span>{this.state.totalMonto
                                .toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                            </span>
                    </div>
                    <div className="totals__container--item">
                        <button
                            className="generar__boton btn btn-success"
                            type="submit"
                            onClick={() => this.props.handleGenerarPreventa(this.state.newPreventaId)}
                        >
                            Generar
                        </button>
                    </div>
                </div>
            </>
        );
    }

}
