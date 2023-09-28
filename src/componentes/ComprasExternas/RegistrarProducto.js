import React, { useState, useEffect } from "react";
import SelectSearch from "react-select-search";
import {
    BotonGuardarLetras
} from "../Plantillas/Botones";
import "../../pages/styles/NewProduct.css";



export function RegistrarProducto(props) {
    const [unidades, setUnidades] = useState([])
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(undefined)

    useEffect(() => {
        const fetchUnidades = async () => {
            try {
                const response = await fetch("/api/productos/unidades");
                const { respuesta: unidades  } = await response.json();
                setUnidades(unidades.map(({ Descripcion: name , IdUnidad: value }) => ({ name, value})));
            } catch (e) {
                setError(e);
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUnidades()
    }, []);


    return (
        <div className="container">
            <div
                className="tab-pane fade show active"
                id="pills-producto"
                role="tabpanel"
                aria-labelledby="pills-producto-tab"
            >
                <form>
                    <div className="">
                        <div className="">
                            <div className="caja-fondo-blanco-m-2 form-group mt-3">
                                <label className="">Nombre</label>
                                <input
                                    type="text"
                                    name="Nombre"
                                    autoFocus
                                    className="input__linea"
                                    required
                                />
                            </div>
                            <div className="caja-fondo-blanco-m-2 form-group">
                                <label className="">Código de Barras</label>
                                <input
                                    type="text"
                                    name="CodigoBarra"
                                    className="input__linea"
                                />
                            </div>
                            <div className="caja-fondo-blanco-m-2">
                                <div className="">
                                    <label>Unidad de Medida</label>
                                </div>
                                <div className="">
                                    <SelectSearch
                                        name="IdAfectacionIgv"
                                        options={unidades}
                                        className="select-search-box"
                                        placeholder="Selecciona"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="caja-fondo-blanco-m-2 form-group">
                                <label className="">Stock Mínimo</label>
                                <input
                                    type="text"
                                    name="StockMinimo"
                                    className="input__linea"
                                    required
                                />
                            </div>
                            <div className="caja-fondo-blanco-m-2 form-group">
                                <label className="">Descripción, palabras claves (separadas por comas)</label>
                                <textarea
                                    name="Descripcion"
                                    className="input__linea"
                                    rows="3"
                                />
                            </div>
                        </div>
                    </div>
                    <div align="right">
                        <BotonGuardarLetras
                            className="mb-3 mr-3"
                        ></BotonGuardarLetras>
                    </div>
                </form>
            </div>
        </div>
    )
}