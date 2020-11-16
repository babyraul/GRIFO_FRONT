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
                                
                                <label>Comprobante que Modifica </label>
                                <div class="form-row align-items-end justify-content-lg-center">
                                    <div className="form-group col-md-3">
                                        <label for="SerieCE">Serie</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="SerieCE"
                                            name="SerieCE"
                                            disabled = {props.form.IdRegistroVenta? true : false} 
                                            value={props.form.SerieCE}
                                            onChange={props.onChangeInput} 
                                        ></input> 
                                    </div>
                                    <div className="form-group col-md-3">
                                        <label for="NumeroCE">Número</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="NumeroCE"
                                            name="NumeroCE" 
                                            disabled = {props.form.IdRegistroVenta? true : false} 
                                            value={props.form.NumeroCE}
                                            onChange={props.onChangeInput} 
                                        ></input> 
                                    </div>
                                    <div className="form-group col-md-1">
                                        <label 
                                            className="btn btn-outline-secondary fas fa-search" 
                                            type="button" 
                                            id="buscar"
                                            onClick={props.handleClickBuscarRV}
                                            title="buscar comprobante"
                                        ></label> 
                                    </div>
                                    <div className="form-group col-md-3">
                                        <label 
                                            className="btn btn-outline-secondary fas fa-hand-pointer" 
                                            type="button" 
                                            id="seleccionar"
                                            onClick={props.handleClickSeleccionarRV}
                                            title="seleccionar comprobante"
                                        ></label> 
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="Descripcion">Descripción o Motivo</label>
                                    <textarea 
                                        className="form-control" 
                                        id="Descripcion" 
                                        rows="3"
                                        value={props.form.Descripcion}
                                        onChange={props.onChangeDescripcion} 
                                    ></textarea>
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