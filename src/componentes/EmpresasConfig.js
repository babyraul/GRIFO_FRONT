import React from 'react';
import './styles/tabla.css';
import PageLoading from './PageLoading.js';
import EmpresasFuncionalidadTabla from './empresasComponentes/EmpresasFuncionalidadTabla.js';

class EmpresasConfig extends React.Component{

    constructor(){
        super()
        this.state={
            IdEmpresa: '',
            
            selected: {},
            
            detalleConfiguraciones: {
                detalleConfiguraciones:[]
            },

            clasificaciones: {
                clasificaciones:[]
            },

            clasificacion:1,
            configFiltrada:[],
            loading: true,
            error:null
        }
        this.toggleRow = this.toggleRow.bind(this);

        this.obtenerDetalleConfiguraciones=this.obtenerDetalleConfiguraciones.bind(this)
        this.obtenerClasificaciones=this.obtenerClasificaciones.bind(this)
        this.ClasificacionChange=this.ClasificacionChange.bind(this)
        this.filtroConfiguracionPorClasificacion = this.filtroConfiguracionPorClasificacion.bind(this)
        this.handleChangeCheckBox = this.handleChangeCheckBox.bind(this)
        this.updateDetalleConfigEmpresa = this.updateDetalleConfigEmpresa.bind(this)
        
    }

    componentDidMount = async() =>{
        this.setState({
            IdEmpresa: this.props.ID,
            clasificacion:1
        })
        this.obtenerClasificaciones()
        this.obtenerDetalleConfiguraciones(this.props.ID)
        
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }


toggleRow(firstName) {
		const newSelected = Object.assign({}, this.state.selected);
		newSelected[firstName] = !this.state.selected[firstName];
		this.setState({
			selected: newSelected
		});
    }
    

    obtenerClasificaciones = async () =>{
        this.setState({loading:true, error:null, clasificacion: 1})
        try {
            const response = await fetch('/api/clasificaciones/clasif');
            const data = await response.json();
            this.setState({
                loading: false,
                clasificacion: 1,
                clasificaciones: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    obtenerDetalleConfiguraciones = async (IdEmpresa) =>{
        this.setState({loading:true, error:null, clasificacion: 1})
        try {
            const response = await fetch(`/api/detalleConfiguraciones/detConfig/${IdEmpresa}`);
            const data = await response.json();
            console.log(data)
            this.setState({
                loading: false,
                detalleConfiguraciones: data
            })
            
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    ClasificacionChange = (e) => {
        this.setState({
            clasificacion: e.target.value
        });
        this.filtroConfiguracionPorClasificacion(e.target.value);
    }

    handleChangeCheckBox = (e)=>{
        this.setState({
            [e.target.name]: e.target.checked
        });
        this.updateDetalleConfigEmpresa(e.target.value, e.target.checked)
    }
    handleChangeList = (e)=>{
        this.setState({
            [e.target.name]: e.target.value
        });
        this.updateDetalleConfigEmpresa(e.target.id, e.target.value)
    }

    updateDetalleConfigEmpresa = async(IdDetalleConfigEmpresa, Estado) => {
        await fetch(`/api/detalleConfiguraciones/detConfig/edit/${IdDetalleConfigEmpresa}`,{
            method:'PUT',
            body: JSON.stringify({
              Estado:Estado
            }),
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
            
        })
        .then(res => res.json())
        .then(data => this.obtenerDetalleConfiguraciones(this.state.IdEmpresa))
        .catch(err => console.log(err))
        //volver a mostrar la informacion
        this.obtenerDetalleConfiguraciones(this.state.IdEmpresa)
    }


    filtroConfiguracionPorClasificacion = (IdClasificacion) => {
        this.state.configFiltrada = this.state.detalleConfiguraciones.detalleConfiguraciones.filter((conf) => {
            return conf.IdClasificacionConfiguracion == IdClasificacion
        })
    }

render = () => {
        if(this.state.loading === true && this.state.detalleConfiguraciones === undefined){
            return <PageLoading/>;
        }


        if(this.state.detalleConfiguraciones.detalleConfiguraciones.length === 0){
            return (
                <div>
                    <h4>Cargando...</h4>
                </div>
            );
        }else{
                        
            if(this.state.detalleConfiguraciones.error){
                return `Error: ${this.state.error.message}`;
            }
            
            return(
                <div className="container text-center">
                <div className="col">
                <div className="col col-lg-12"  >
                    <div className="card cardEmpresas bg-light ">
                    <div className=" bg-dark text-white text-center card-header">Funcionalidad</div>
                    <div className="card-body">

                    <div  className="row col-12">
                        <div className="col-12" >
                            <form className="col-12">
                                <label className="col-6">Clasificación</label>
                                <select onChange={this.ClasificacionChange} autoFocus className="btn btn-outline-dark dropdown-toggle col-6" aria-haspopup="true" aria-expanded="false">
                                    
                                    <option defaultValue>- Seleccionar una clasificación -</option>
                                    {
                                        this.state.clasificaciones.clasificaciones.map((obj) => {
                                            
                                            return <option  key={obj.IdClasificacionConfiguracion} 
                                                            value={obj.IdClasificacionConfiguracion} 
                                                            onChange={this.ClasificacionChange} 
                                                    > {obj.Nombre} </option> 

                                        })      
                                    }
                                </select>
                                
                                <div >
                                    <br/>
                                    <div id="table" >
                                        <EmpresasFuncionalidadTabla
                                            state = {this.state}
                                            handleChangeCheckBox = {this.handleChangeCheckBox}
                                            handleChangeList = {this.handleChangeList}
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                </div>
                </div>
                </div>
                </div>
            )
        }
    }
}

export default EmpresasConfig;