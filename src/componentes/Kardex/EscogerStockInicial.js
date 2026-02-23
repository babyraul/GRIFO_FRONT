import React, { useState, useEffect } from "react";
import { BotonLetras, BotonCancelar } from "../Plantillas/Botones.js";
import '../styles/Kardex.css';
import sunat from "../images/sunat.png"
import sinComprobantes from "../images/sinComprobantes.jpg"
import { notificarError, notificarMsg } from "../Almacenes/AlmacenNotify.js";
import swal from "sweetalert";
import Modal from "../clientes/ClienteModal";

const EscogerStockInicial = (props) => {

    const [codigoUsuarios, setCodigoUsuarios] = useState([]);
    const [codigoUsuarioInput, setCodigoUsuarioInput] = useState("");
    const [showModalValidacion, setShowModalValidacion] = useState(false);

    useEffect(() => {
        fetchCodigoValidacion();
    }, []);

    const fetchCodigoValidacion = async () => {
        try {
            const req = await fetch('/api/usuarios/codigoConfirmacion/sucursal');
            const res = await req.json();

            if (req.ok) {
                setCodigoUsuarios(res.map(c => c.Codigo));
            }
        } catch (e) {
            console.error(e);
        }
    }

    const openModalValidacion = () => {
        setShowModalValidacion(true);
    }

    const validarCodigoUsuario = async () => {
        const codigoInput = codigoUsuarioInput;
        setCodigoUsuarioInput("");

        const validCode = codigoUsuarios.some(c => c == codigoInput);

        if (!validCode) {
            notificarMsg('El codigo ingresado no es correcto.', 'warning');
            return;
        }

        notificarMsg("Validacion completada exitosamente.");
        setShowModalValidacion(false);

        const restart = await swal({
            title: "¿Está seguro?",
            text: "¿Desea reiniciar el stock de todos los productos?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
            closeOnClickOutside: false
        });

        if (!restart) {
            return;
        }

        try {
            const req = await fetch('/api/kardex/reiniciar-stock');
            if (!req.ok) {
                throw new Error('Error en la petición');
            }

            notificarMsg('Stock reiniciado exitosamente');
        } catch (error) {
            notificarError('Intente nuevamente! Ocurrió un error al reiniciar el stock.');
        }
    }

    const onValidarCodigoKeyDown = (event) => {
        if (event.key === "Enter") {
            validarCodigoUsuario();
        }
    }

    return (
        <React.Fragment>
            <div className="ProcesarBoton mt-1">
                <BotonCancelar
                    onClick={props.history.goBack}
                    className="ml-4"
                />
            </div>

            <div className="kardex__container">
                <div className="kardex">
                    <div className="reporteVentasProd">

                        <div className="KardexDocumento mb-4 mt-4" >
                            <div className="imgcomprobante">
                               <img src={sunat} alt="comprobante"/>
                            </div>
                            <div className="input__KardexDivSmall imgcomprobante mt-4">
                                <BotonLetras
                                    type="button"
                                    to="/stockinicial"
                                >Con Comprobante
                                </BotonLetras>
                            </div>
                        </div>

                        <div className="KardexDocumento mb-4" >
                            <div className="imgcomprobante">
                               <img src={sinComprobantes} style={{height: '83px'}} alt="sin comprobante"/>
                            </div>
                            <div className="input__KardexDivSmall imgcomprobante mt-2">
                                <BotonLetras
                                    type="button"
                                    to="/stockinicialSC"
                                >Sin Comprobante
                                </BotonLetras>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="kardek">
                    <div className="reporteVentasProd">
                        <BotonLetras
                            type="button"
                            onClick={openModalValidacion}
                        >Reiniciar stock
                        </BotonLetras>
                    </div>
                </div>
            </div>

            <Modal isOpen={showModalValidacion} onClose={() => setShowModalValidacion(false)} width='900px'
                   title="Validar Reinicio de Stock">
                <label className="font-weight-bold" htmlFor="inputValidacion">
                    Codigo
                </label>
                <input type="password"
                       name="inputValidacion"
                       value={codigoUsuarioInput}
                       className="form-control mb-2"
                       onChange={e => setCodigoUsuarioInput(e.target.value)}
                       onKeyDown={onValidarCodigoKeyDown}/>

                <div className="d-flex justify-content-end">
                    <button
                        className="btn btn-verde-mfp-letra-normal"
                        title="Validar"
                        onClick={validarCodigoUsuario}
                    >Validar</button>
                </div>
            </Modal>
        </React.Fragment>
    );
}

export default EscogerStockInicial;
