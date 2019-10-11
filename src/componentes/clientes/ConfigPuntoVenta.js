import React from 'react';
import ListaPuntosVenta from './PuntosVenta';
import SelectEmpresa from './EmpresasLista';
import SelectSucursal from './SucursalesLista';


class ConfigPuntoVenta extends React.Component{
    constructor(){
        super()
        this.state={
            dataEmpresas:[],
            dataSucursales:[],
            dataPuntosVenta:[],

            buscarEmpresa:"",
            idEmpresa: 0,
            loading: true,
            error: null,

        }
    }

    componentDidMount() {
        this.TraerEmpresas();
        // this.TraerSucursales();
    }

    TraerEmpresas = async () => {
        // this.setState({ loading: true, error: null });
        try {
          const response = await fetch("/api/empresas");
          const data = await response.json();
          const empresas = data.empresas.filter(act => {
            return act.Estado == "Activo";
          });
          this.setState({
            loading: false,
            dataEmpresas: empresas
          });
          
        } catch (error) {
          this.setState({ loading: false, error: error });
        }
        console.log('Empresas: ',this.state.dataEmpresas)
    }

    EmpresaChange = e => {
        this.TraerSucursales(e.target.value);
        this.TraerPuntosVenta(-1);
    }
    SucursalChange = e => {
        console.log(e.target.value);
        this.TraerPuntosVenta(e.target.value);
    }
    
    TraerSucursales = async (idemp)=>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/sucursales`);
            const dataSuc = await response.json();
            //console.log(response.headers);
            this.setState({
                loading: false,
                dataSucursales: dataSuc.sucursales,
            });

            const dataS = this.state.dataSucursales.filter((sucursal)=>{
                return sucursal.IdEmpresa === parseInt(idemp)
            });
            // console.log(dataS);
            this.setState({
                dataSucursales: dataS,
            });

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
        // console.log('Sucursales: ',this.state.dataSucursales);
    };

    TraerPuntosVenta = async (idsuc)=>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/puntosVenta/sucursal/${idsuc}`);
            const dataPV = await response.json();
            console.log('PV',dataPV[0]);
            this.setState({
                loading: false,
                dataPuntosVenta: dataPV[0],
            });

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
        // console.log('Sucursales: ',this.state.dataSucursales);
    };


    render(){
        return(
            <div className="container m-4">
                <div className="row">
                    <h1>Configuración de Puntos de Venta</h1>
                </div>
                <div className="row ">
                    <div className=" col alert alert-primary" role="alert">
                        Módulo de configuración y gestión de Puntos de Venta por Sucursal, si desea apoyo <a href="#" className="alert-link">contáctenos</a>.
                    </div>                    
                </div>
                <div className="row">
                    <div className="col">
                        <label for="cbEmpresa">Empresa:</label>
                        <SelectEmpresa  
                                id="cbEmpresa" 
                                dataEmpresas = {this.state.dataEmpresas}
                                EmpresaChange = {this.EmpresaChange}
                        />
                    </div>                    
                    <div className="col">
                        <label for="cbSucursal">Sucursal:</label>
                        <SelectSucursal  
                                id="cbSucursal" 
                                dataSucursales = {this.state.dataSucursales}
                                SucursalChange = {this.SucursalChange}
                        />
                    </div>                    
                </div>
                <div className="row">
                    <div className="col">
                        <ListaPuntosVenta 
                            dataPuntosVenta = {this.state.dataPuntosVenta}
                        />
                    </div>                    
                    <div className="col">
                        <form>

                        </form>
                    </div>                    
                </div>
            </div>
        );
    }
}

export default ConfigPuntoVenta;