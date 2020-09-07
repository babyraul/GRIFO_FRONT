import React from "react";
import { BotonLetras, BotonCancelar } from "../Plantillas/Botones.js";
import '../styles/Kardex.css';

class EscogerStockInicial extends React.Component{

    render(){
        return(
            <React.Fragment>
                <div className="ProcesarBoton mt-1">
                    <BotonCancelar
                        onClick={this.props.history.goBack}
                        className="ml-4"
                    />
                </div>

                <div className="kardex__container">
                    <div className="kardex">
                        <div className="reporteVentasProd">

                            <div className="KardexDocumento mb-4" >
                                {/* imagen aqui */}
                                <div className="input__KardexDivSmall">
                                    <BotonLetras
                                        type="button"
                                        to="/stockinicial" 
                                    >Con Comprobante
                                    </BotonLetras>
                                </div>
                            </div>

                            <div className="KardexDocumento mb-4" >
                                {/* imagen aqui */}
                                <div className="input__KardexDivSmall">
                                    <BotonLetras
                                        type="button"
                                        to="/stockinicialSC" 
                                    >Sin Comprobante
                                    </BotonLetras>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default EscogerStockInicial