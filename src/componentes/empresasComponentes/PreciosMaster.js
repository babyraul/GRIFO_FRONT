import React from 'react';
import "react-moment"; 
//Header
import Header from "../../componentes/Header.js";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class PreciosMaster extends React.Component{

    constructor(){
    
        super()
            this.state={
                PrecioNombre:'',
                IdPrecioEdit:0,
                addOrEdit:1,
                botonText:"Añadir",
                plantillaPrecios:{
                    plantillaPrecios:[]
                },
            }
            this.obtenerPreciosPlantilla = this.obtenerPreciosPlantilla.bind(this)
            this.añadirOrEditarPrecio = this.añadirOrEditarPrecio.bind(this)
            this.añadirPrecio = this.añadirPrecio.bind(this)
            this.editarNombrePrecio = this.editarNombrePrecio.bind(this)
        }

        componentDidMount = () =>{
            this.obtenerPreciosPlantilla()
        }

        handleChange = (event)=>{
            const {name,value}= event.target
            this.setState({
                [name]:value
            })
        }

        añadirOrEditarPrecio = () => {
            console.log(this.state.addOrEdit)
            if(this.state.addOrEdit == 1){
                this.añadirPrecio()
            } else if (this.state.addOrEdit == 2){
                this.editarPrecio()
            }
        }

        añadirPrecio = async() => {
            this.setState({loading:true, error:null})
            try{
                const res = await fetch(`/api/detalleConfiguraciones/preciosEmpresaConfig/add`,{
                    method:'POST',
                    body: JSON.stringify({
                        Nombre: this.state.PrecioNombre          
                    }),
                    headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                    }
                })        
                console.log(res.json())    
                this.setState({
                    addOrEdit:1
                })
            }
            catch (err) {console.log(err)}
        }
        editarPrecio = async() => {
            this.setState({loading:true, error:null})
            try{
                const res = await fetch(`/api/detalleConfiguraciones/preciosEmpresaConfig/editP/plantilla`,{
                    method:'PUT',
                    body: JSON.stringify({
                        IdPrecioPlantilla: this.state.IdPrecioEdit,
                        Nombre: this.state.PrecioNombre          
                    }),
                    headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                    }
                })        
                console.log(res.json())
            }
            catch (err) {console.log(err)}
        }

        obtenerPreciosPlantilla = async () =>{
            this.setState({loading:true, error:null})
            try {
                const response = await fetch(`/api/detalleConfiguraciones/preciosEmpresaConfig/precios/plantilla`);
                const data = await response.json();
                console.log(data)
                this.setState({
                    loading: false,
                    plantillaPrecios: data
                })
            }catch(error){
                this.setState({loading: false, error: error})
            }
        }

        editarNombrePrecio = async(e) => {
            console.log(e.target.value," - ",e.target.name)
            await this.setState({ 
                IdPrecioEdit: e.target.value,
                PrecioNombre: e.target.name,               
                addOrEdit: 2,
                botonText: "Editar"
            })
        }

    render = () =>{
        var b = 0
        return(
            <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="Precios"
                    child="Configuración"
                />
                <div className="p-5" >
                    <div className="row justify-content-md-center">
                        <div className="col 12" >
                        <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Configuración Precios</div>
                                <div className="card-body col-12">
                                    <form onSubmit={this.añadirOrEditarPrecio}>
                                        <div className="row form-group col-12">
                                            
                                            <label className="col-2">Precio:  </label>
                                            <input name="PrecioNombre" 
                                                className="empresa_input form-control col-6" 
                                                onChange={this.handleChange}
                                                value={this.state.PrecioNombre}
                                                placeholder="Nombre" 
                                                type="text" 
                                                required/>
                                                <div className="col-1"></div>
                                            <button className="btn btn-outline-primary ml-1 mr-1 col-2" type="submit"> {this.state.botonText} </button>
                                        </div>
                                    </form>
                                    <br/>
                                    <table align="center" className="col-7" >
                                        <thead className="text-center bg-dark text-white">
                                            <tr>
                                                <th scope="col" align="center"> Precio</th>
                                                <th scope="col" align="center">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                this.state.plantillaPrecios.plantillaPrecios.map((obj)=>{
                                                    b=b+1;
                                                    if(obj.IdPrecioPlantilla < 5){
                                                        return(
                                                            
                                                                <tr key={obj.IdPrecioPlantilla}>
                                                                    <td>{b}. {obj.Nombre}</td>
                                                                </tr>
                                                            )
                                                        }else {
                                                            return(
                                                            
                                                                <tr key={obj.IdPrecioPlantilla}>
                                                                    <td>{b}. {obj.Nombre}</td>
                                                                    <td align="center">
                                                                        <button title="Editar Precio" className="btn btn-outline-primary ml-1 mr-1" onClick={this.editarNombrePrecio} name={obj.Nombre} value={obj.IdPrecioPlantilla}><i className="fas fa-edit"></i></button>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        }
                                                    }
                                                )
                                            }
                                        </tbody>
                                    </table>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default PreciosMaster