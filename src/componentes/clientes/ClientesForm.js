import React from 'react'

class ClientesForm extends React.Component{
    
    render(){
        // const listaregiones= this.props.data.filter((item)=>{
        //     return item.CodProvincia==="00"
        // });
        return(
            // <div className="container" b>
                        <form onSubmit={this.props.onSubmit} className="grid" >                        
                            
                            <ul className="nav nav-tabs" id="pills-tab" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active" id="pills-home-tab" data-toggle="pill" href="#pills-home" role="tab" aria-controls="pills-home" aria-selected="true">Datos Generales</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-profile-tab" data-toggle="pill" href="#pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">Condiciones de Contribuyente</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-contact-tab" data-toggle="pill" href="#pills-contact" role="tab" aria-controls="pills-contact" aria-selected="false">Créditos y Formas de Pago</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-estado-tab" data-toggle="pill" href="#pills-estado" role="tab" aria-controls="pills-estado" aria-selected="false">Estados</a>
                                </li>
                            </ul>
                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane fade show active p-4" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">

                                    <div className="form-group row">
                                        <div className="col-3">
                                            <label>Tipo de Cliente</label>
                                            <select onChange={this.props.onChange} className="form-control" name="TipoCliente" 
                                            value={this.props.formValues.TipoCliente}>
                                                <option value="1">Genérico</option>
                                                <option value="2">Natural</option>
                                                <option value="3">Jurídico</option>
                                            </select>
                                        </div>
                                        <div className="col-3">
                                            <label>Tipo Documento</label>
                                            <select onChange={this.props.onChange} className="form-control" name="TipoDocumento" 
                                            value={this.props.formValues.TipoDocumento}>
                                                <option value="1">Genérico</option>
                                                <option value="2">DNI</option>
                                                <option value="3">RUC</option>
                                                <option value="4">Extranjeria</option>
                                            </select>
                                        </div>
                                        <div className="col-6">
                                            <label> Nro Documento</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="NroDocumento" 
                                            value={this.props.formValues.NroDocumento}/>
                                        </div>
                                    </div>


                                    <div className="form-group">
                                        <label>Razon Social / Nombre</label>
                                        <input onChange={this.props.onChange} className="form-control" type="text" name ="RazonSocial" 
                                        value={this.props.formValues.RazonSocial}/>
                                    </div>                        

                                    <div className="form-group">
                                        <label>Nombre Comercial</label>
                                        <input onChange={this.props.onChange} className="form-control" type="text" name ="NombreComercial" 
                                        value={this.props.formValues.NombreComercial}/>
                                    </div>      

                                    <div className="form-group">
                                            <label>Región</label>
                                            <select onChange ={this.props.onChangeRegion} className="form-control custom-select col-3 m-2" name="Region"
                                            value={this.props.formValues.Region}>
                                                <option>selecccione región</option>
                                                {
                                                    this.props.datareg.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodRegion}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <label>Provincia</label>
                                            <select onChange={this.props.onChangeProvincia} className="form-control custom-select col-3 m-2" name="Provincia"
                                            value={this.props.formValues.Provincia}>
                                                <option>selecccione provincia</option>
                                                {
                                                    this.props.dataprov.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodProvincia}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <label>Distrito</label>
                                            <select onChange={this.props.onChangeDistrito} className="form-control custom-select col-3 m-2" name="Distrito" 
                                            value={this.props.formValues.Distrito}>
                                                <option>selecccione distrito</option>
                                                {
                                                    this.props.datadist.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodDistrito}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                    </div>                  

                                    <div className="form-group row">
                                        <div className="col-6">
                                            <label>Dirección</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="Direccion" 
                                            value={this.props.formValues.Direccion}/>
                                        </div>
                                        <div className="col-3">
                                            <label>Telefono</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="Telefono" 
                                            value={this.props.formValues.Telefono}/>
                                        </div>
                                        <div className="col-3">
                                            <label>Celular</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="Celular" 
                                            value={this.props.formValues.Celular}/>
                                        </div>
                                    </div>      

                                    <div className="form-group row">
                                        <div className="col-6">
                                            <label>Correo Electrónico</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="CorreoElectronico" placeholder="nombre@ejemplo.com"
                                            value={this.props.formValues.CorreoElectronico}/>
                                        </div>
                                        <div className="col-6">
                                            <label>Persona Contacto</label>
                                            <input onChange={this.props.onChange} className="form-control" type="text" name ="PersonaContacto" 
                                            value={this.props.formValues.PersonaContacto}/>
                                        </div>
                                    </div>      

                                </div>
                                <div className="tab-pane fade p-3" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">...</div>
                                <div className="tab-pane fade p-3" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">Aqui va informacion de los créditos y formas de apgo del cliente</div>
                                <div className="tab-pane fade p-3" id="pills-estado" role="tabpanel" aria-labelledby="pills-estado-tab">Aqui van los datos de Estados del Cliente</div>
                            </div>
                            <div className="m-2" align="center">
                                <button type="submit" onClick={this.props.onSubmitVolver} className="btn btn-info m-3">Volver</button>
                                <button type="submit" onClick={this.props.onSubmit} className="btn btn-primary m-3">{this.props.accion}</button>
                            </div>
                            {this.props.error && <p className="text-danger">{this.props.error.message}</p>}
                        </form>
            // </div>
        );
    }
}

export default ClientesForm;