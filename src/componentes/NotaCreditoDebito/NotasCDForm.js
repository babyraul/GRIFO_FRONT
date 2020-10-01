import React from "react"
import ModalNCD from "../clientes/ClienteModal";
import ListaRVSearch from "./NotasCDListRVSearch"


const NotasCDForm = props => {
        return (
            <div className="container align-content-center">
                <div className="row">
                    <div className="col ">
                        <div className="card ">
                            <div className="card-header">
                                Registro de Notas de Crédito y Débito
                            </div>
                            <div className="card-body">
                                <div class="form-group">
                                    <label for="TipoNCD">Tipo de Comprobante</label>
                                    <select 
                                            id="TipoNCD" 
                                            class="form-control"
                                            value={props.form.TipoNCD}
                                            onChange={props.onChangeTipoNCD}
                                    >
                                        <option value="1">01 - Nota de Crédito</option>
                                        <option value="2">02 - Nota de Débito</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="IdTipoNCD">Tipo Afectación</label>
                                    <select 
                                            id="IdTipoNCD" 
                                            class="form-control"
                                            value={props.form.IdTipoNCD}
                                            onChange={props.onChangeTipoNCDdetalle}
                                    >
                                        { props.dataTipoNCDFilter.map( item=>{
                                            return(
                                                <option 
                                                    key = { item.IdTipoNCD } 
                                                    value = { item.IdTipoNCD }
                                                > { item.CodigoTipoNCD } - { item.DescripcionTipoNCD } </option>        
                                            )
                                        } )
                                        }
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="Descripcion">Descripción</label>
                                    <textarea 
                                        className="form-control" 
                                        id="Descripcion" 
                                        rows="3"
                                        value={props.form.Descripcion}
                                        onChange={props.onChangeDescripcion} 
                                    ></textarea>
                                </div>
                                <label>Comprobante que Modifica </label>
                                <div class="form-row align-items-end justify-content-lg-center">
                                    <div className="form-group col-md-3">
                                        <label for="serie">Serie</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="serie"
                                            disabled 
                                            value={props.form.SerieCE}
                                        ></input> 
                                    </div>
                                    <div className="form-group col-md-3">
                                        <label for="nrocomp">Número</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="nrocomp" 
                                            disabled 
                                            value={props.form.NumeroCE}
                                        ></input> 
                                    </div>
                                    <div className="form-group col-md-6">
                                        <button 
                                            className="btn btn-secondary" 
                                            type="button" 
                                            id="tipocomp"
                                            onClick={props.handleClickBuscarRV}
                                        >Buscar</button> 
                                    </div>
                                </div>
                                <button 
                                    className="btn btn-info btn-lg btn-block"
                                    onClick={props.handleSubmit}
                                >Registrar</button>
                            </div>
                            <div className="card-footer">

                            </div>
                        </div>
                        
                        <ModalNCD isOpen={props.form.modalListRVIsOpen} onClose={props.handleCloseModalRV}
                                    title="BUSCAR REGISTRO DE VENTA">
                                <ListaRVSearch 
                                    onClose = {props.handleCloseModalRV}
                                    form = {props.form}
                                />
                        </ModalNCD>

                    </div>
                </div>
            </div>
        )
}

export default NotasCDForm