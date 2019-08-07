import React from 'react'

class ClientesForm extends React.Component{
    
    
    handleChange=(e)=>{      
        this.setState({
            [e.target.name]: e.target.value,
            ubiprovincias: this.props.data.filter((item)=>{
                return item.CodRegion==="06" && item.CodDistrito==="00" && item.CodProvincia!="00"
            }),
        });
        
    };

    handleClick=(e)=>{

    };
    
    handleSubmit=(e)=>{
        e.preventDefault();
        console.log(this.state);
    };

    render(){
        const listaregiones= this.props.data.filter((item)=>{
            return item.CodProvincia==="00"
        });
        return(
            // <div className="container" b>
                <form onSubmit={this.handleSubmit}>                        
                    <h1>Nuevo Cliente</h1>
                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                        <li className="nav-item">
                            <a className="nav-link active" id="pills-home-tab" data-toggle="pill" href="#pills-home" role="tab" aria-controls="pills-home" aria-selected="true">Perfil</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" id="pills-profile-tab" data-toggle="pill" href="#pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">Otros Datos</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" id="pills-contact-tab" data-toggle="pill" href="#pills-contact" role="tab" aria-controls="pills-contact" aria-selected="false">Estados</a>
                        </li>
                    </ul>
                    <div className="tab-content" id="pills-tabContent">
                        <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">

                            <div className="form-group ">
                                <label>Tipo de Cliente</label>
                                <select onChange={this.props.onChange} className="form-control col-3" name="TipoCliente" 
                                value={this.props.formValues.TipoCliente}>
                                    <option value="1">Genérico</option>
                                    <option value="2">Natural</option>
                                    <option value="3">Jurídico</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Tipo Documento</label>
                                <select onChange={this.props.onChange} className="form-control col-3" name="TipoDocumento" 
                                value={this.props.formValues.TipoDocumento}>
                                    <option value="1">Genérico</option>
                                    <option value="2">DNI</option>
                                    <option value="3">RUC</option>
                                    <option value="4">Extranjeria</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label> Nro Documento</label>
                                <input onChange={this.props.onChange} className="form-control col-4" type="text" name ="NroDocumento" 
                                value={this.props.formValues.NroDocumento}/>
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
                                    <select onChange ={this.props.onChange} className="form-control col-3" name="Region"
                                    value={this.props.formValues.Region}>
                                        {
                                            listaregiones.map((item)=>{
                                                return <option key={item.IdUbigeo} value={item.CodRegion}> {item.NombreUbigeo} </option>
                                            })
                                        }
                                    </select>
                                    <label>Provincia</label>
                                    <select onChange={this.props.onChange} className="form-control col-3" name="Provincia"
                                    value={this.props.formValues.Provincia}>
                                        {/* {
                                            this.state.ubiprovincia.map((item)=>{
                                                return <option key={item.IdUbigeo} value={item.CodProvincia}> {item.NombreUbigeo} </option>
                                            })
                                        } */}
                                    </select>
                                    <label>Distrito</label>
                                    <select onChange={this.props.onChange} className="form-control col-3" name="Distrito" 
                                    value={this.props.formValues.Distrito}>
                                        {/* {
                                            this.state.ubidistrito.map((item)=>{
                                                return <option key={item.IdUbigeo} value={item.CodRegion}> {item.NombreUbigeo} </option>
                                            })
                                        } */}
                                    </select>
                            </div>                  

                        </div>
                        <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">...</div>
                        <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">...</div>
                    </div>
                    <div className="mb-2" align="center">
                        <button type="submit" onClick={this.handleClick} className="btn btn-primary">Grabar</button>
                    </div>
                </form>
            // </div>
        );
    }
}

export default ClientesForm;