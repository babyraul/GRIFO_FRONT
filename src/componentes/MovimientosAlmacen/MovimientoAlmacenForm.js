import React from "react"
import DatePicker from "react-datepicker";
import MovimientoAlmacenDetalle from './MovimientoAlmacenDetalle'
import SearchItem from '../Compras/SearchItem'
import NumericInput from 'react-numeric-input';
import { 
    BotonEditar, 
    BotonDelete, 
    BotonAdd, 
    BotonLetras,
    BotonAddCliente, 
    BotonAddProveedor,
    BotonAddPequeño
} from '../Plantillas/Botones'

function MovimientoAlmacenForm (props){
    // debugger
    return(
        <div>
            <hr width="1024px"></hr>
            <form>
                <div className="form-row">
                    <div className="form-group col-md-2">
                        <label for="FechaMovimiento">Fecha Movimiento</label>
                        <DatePicker
                                id="FechaMovimiento"
                                name="FechaMovimiento"
                                className="form-control"
                                showPopperArrow={true}
                                selected={props.form.FechaMovimiento}
                                onChange={props.handleChangeFechaMovimiento}
                                dateFormat="dd-MM-yyyy"
                        />
                    </div>
                    <div className="form-group col-md-2">
                        <label for="IdTipoMovimientoAlmacen">Tipo Movimiento</label>
                        <select className="selectpicker form-control" 
                                id="IdTipoMovimientoAlmacen" 
                                value={props.form.IdTipoMovimientoAlmacen}
                                onChange={props.handleChangeTipoMovimiento}
                        >
                            {props.dataTipoMovimiento.map(item=>{
                                return(
                                    <option  key={item.IdTipoMovimientoAlmacen} value={item.IdTipoMovimientoAlmacen} title={item.Tipo}>{item.DescripcionCorta}</option>
                                )
                            })}
                        </select>
                    </div>
                    <div className="form-group col-md-4">
                        <label for="IdTipoTransaccionAlmacen">Tipo Transacción</label>
                        <select className="selectpicker form-control" 
                                id="IdTipoTransaccionAlmacen" 
                                value={props.form.IdTipoTransaccionAlmacen}
                                onChange={props.handleChangeTipoTransaccion}
                        >
                            {props.dataTipoTransaccion.map(item=>{
                                return(
                                    <option  key={item.IdTipoTransaccionAlmacen} value={item.IdTipoTransaccionAlmacen} title={item.Descripcion} >{item.DescripcionCorta}</option>
                                )    
                            })}
                        </select>
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group col-md-5">
                        <label for="IdTipoDocumentoSunat">Documento Asociado</label>
                        <select className="selectpicker form-control" 
                                id="IdTipoDocumentoSunat" 
                                value={props.form.IdTipoDocumentoSunat}
                                onChange={props.handleChangeTipoDocumentoSunat}
                        >
                            {props.dataTipoDocumentoSunat.map(item=>{
                                return(
                                    <option width="20px"  key={item.IdTipoDocumentoSunat} value={item.IdTipoDocumentoSunat} title={item.Descripcion}>{item.DescripcionCorta}</option>
                                )    
                            })}
                        </select>
                    </div>
                    <div className="input-group col-md-2">
                        <label> Nro Documento</label>
                        <div className="input-group">
                            <div className="form-group-append mb-3">
                                <button 
                                    type="button" 
                                    className="btn btn-outline-secondary "
                                    // onClick={this.props.handleClickRuc}
                                    title='buscar'
                                >
                                    <i className="fas fa-search"/>
                                </button>
                            </div>
                            <input  name="NroDocumentoSunat" 
                                className="form-control" 
                                // onChange={this.props.handleChangeForm} 
                                type="text" 
                                // value= {this.props.form.NroDocumentoSunat}
                                disabled
                            />
                        </div>
                    </div>
                </div>

                <div className="card disabled" >
                    <div className="card-header">
                        Detalle del Movimiento de Almacen
                    </div>
                    <div className="card-body">
                        {/* search items */}
                        <div className="form-row" >
                            <div className="col-7">
                                <label>Elejir Item</label>
                                <SearchItem data_SelectSearch={props.dataListaProductos} 
                                            onChange={props.handleChange_SelectSearch} 
                                            id_SelectSearch={props.form.id_SelectSearch} />
                            </div>
                            <div className="col-2 mb-3">
                                <label> Precio</label>
                                <NumericInput 
                                        className="form-control form-control-sm" 
                                        name="PrecioCosto" 
                                        min={0} 
                                        max={10000} 
                                        step={1}
                                        precision={5} 
                                        onChange={props.handleChangePrecioCosto}
                                        value={props.form.PrecioCosto}
                                        onFocus= {e=> e.target.select()}
                                />
                            </div>
                            <div className="col-2">
                                <label> Cantidad</label>
                                <NumericInput 
                                    className="form-control form-control-sm" 
                                    name="Cantidad" 
                                    min={0} 
                                    max={10000} 
                                    step={1}
                                    precision={3} 
                                    onChange={props.handleChangeCantidad}
                                    value={props.form.Cantidad}
                                    onFocus={e=> e.target.select()}
                                />
                            </div>
                            <div className="col-1 mt-4">
                                    <BotonAddPequeño 
                                        title="agregar item"
                                        type="button"
                                        onClick={props.handleAgregarItem}
                                        disabled={props.form.IdMovimientoAlmacen? false: true}
                                    />
                            </div>             
                        </div>

                        {/* lista de items */}
                        <div className="form-row">
                            <MovimientoAlmacenDetalle data = {props.dataDetalleMovimientoAlmacen} />
                        </div>
                    </div>
                </div>


                {/* footer */}
                <div className="form-row">
                    <div className="col-12">
                        <div class="card">
                            <div class="card-body">
                                Aqui va los subtotales y totales
                            </div>
                        </div>
                    </div>
                </div>

                {/* botones de accion */}
                <div className="form-row m-3 justify-content-center">
                    <div className="col-12">
                        <button type="button" className="btn btn-secondary mr-2" onClick={props.handleCloseModalMA}>Cancelar</button>
                        <button type="button" className="btn btn-info" onClick={props.handleSubmit}>{props.accion=='Nuevo'? 'Crear MA': 'Actualizar MA'}</button>
                    </div>
                </div>



            </form>
        </div>
    )
}

export default MovimientoAlmacenForm