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
                plantillaPrecios:{
                    plantillaPrecios:[]
                },
            }
            this.obtenerPreciosPlantilla = this.obtenerPreciosPlantilla.bind(this)
            this.añadirPrecio = this.añadirPrecio.bind(this)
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

        añadirPrecio = async() => {
            this.setState({loading:true, error:null, clasificacion: 1})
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
            }
            catch (err) {console.log(err)}
        }

        obtenerPreciosPlantilla = async () =>{
            this.setState({loading:true, error:null, clasificacion: 1})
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

    render = () =>{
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
                                    <table className="col-4" >
                                        <thead className="text-center bg-dark text-white">
                                            <tr>
                                                <th scope="col" align="center"> Precio</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                this.state.plantillaPrecios.plantillaPrecios.map((obj)=>{
                                                    return(
                                                            <tr key={obj.IdPrecioPlantilla}>
                                                                <td>{obj.IdPrecioPlantilla}. {obj.Nombre}</td>
                                                            </tr>
                                                        )
                                                    }
                                                )
                                            }
                                        </tbody>
                                    </table>
                                <div className="col-7">
                                    <form onSubmit={this.añadirPrecio}>
                                        <label>Precio: </label>
                                        <input name="PrecioNombre" 
                                            className="form-control col-2" 
                                            onChange={this.handleChange}
                                            value={this.state.PrecioNombre}
                                            placeholder="Nombre" 
                                            type="text" 
                                            required/>
                                        <button type="submit"> Añadir </button>
                                    </form>
                                    </div>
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