import React from 'react'

class ClientesForm extends React.Component{
    constructor(){
        super()
        this.state={
            TipoCliente: "1",
            TipoDocumento: "1",
            NroDocumento: "26724414",
            RazonSocial: "",
            NombreComercial: "", 

            loading: true,
            error:null,
            data:{
                results:[]
            }
        }
        const contenido = "ugiat id quis dolor culpa eiusmod anim velit excepteur proident dolor aute qui magna. Ad proident laboris ullamco esse anim Lorem Lorem veniam quis Lorem irure occaecat velit nostrud magna nulla. Velit et et proident Lorem do ea tempor officia dolor. Reprehenderit Lorem aliquip labore est magna commodo est ea veniam consectetur.";
    }

    componentDidMount(){
        //this.listaClientes();
    }
    
    handleChange=(e)=>{      
        this.setState({
            [e.target.name]: e.target.value,
        });
    }


    handleClick=()=>{
        console.log(this.state);
    }

    render(){
        return(
            // <div className="container" b>
                <form>                        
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
                                <select onChange={this.handleChange} className="form-control col-3" name="TipoCliente" value={this.state.TipoCliente}>
                                    <option value="1">Genérico</option>
                                    <option value="2">Natural</option>
                                    <option value="3">Jurídico</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Tipo Documento</label>
                                <select onChange={this.handleChange} className="form-control col-3" name="TipoDocumento" value={this.state.TipoDocumento}>
                                    <option value="1">Genérico</option>
                                    <option value="2">DNI</option>
                                    <option value="3">RUC</option>
                                    <option value="4">Extranjeria</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label> Nro Documento</label>
                                <input onChange={this.handleChange} className="form-control col-4" type="text" name ="NroDocumento" value={this.state.NroDocumento}/>
                            </div>                        

                            <div className="form-group">
                                <label>Razon Social / Nombre</label>
                                <input onChange={this.handleChange} className="form-control" type="text" name ="RazonSocial" value={this.state.RazonSocial}/>
                            </div>                        

                            <div className="form-group">
                                <label>Nombre Comercial</label>
                                <input onChange={this.handleChange} className="form-control" type="text" name ="NombreComercial" value={this.state.NombreComercial}/>
                            </div>                        

                        </div>
                        <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">...</div>
                        <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">...</div>
                    </div>
                    <div className="mb-2" align="center">
                        <button type="button" onClick={this.handleClick} className="btn btn-primary">Grabar</button>
                    </div>
                </form>
            // </div>
        );
    }
}

export default ClientesForm;