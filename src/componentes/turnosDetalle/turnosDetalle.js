import React from 'react';
import PageLoading from '../PageLoading.js';
//Header
import Header from "../Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class turnosDetalle extends React.Component{

    constructor(){
        super()
        this.state={
            //Info de las cajas por sucursal
            IdCaja:1,
            dataCaj: {
                cajasSucursal:[]
            },
            //Info de los turnos por caja
            IdTurno:1,
            dataTur: {
                turnos:[]
            },
            loading: true,
            error:null,
        }
        this.obtenerCajas = this.obtenerCajas.bind(this);
        this.obtenerTurnos = this.obtenerTurnos.bind(this);
    }

    componentDidMount(){
        this.obtenerCajas();
        this.obtenerTurnos(1);
    }

    obtenerCajas = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/cajas/`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataCaj: data
            })
           console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    obtenerTurnos = async(IdCaja) => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/turnosCaj/${IdCaja}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTur: data
            })
           console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    handleChangeCaja = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        console.log(e.target.value)
        this.obtenerTurnos(e.target.value);
    }

    handleChangeTurno = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
    }

    render(){
        return(
            <React.Fragment>
                <div className="row form-group col-12">
                    <label className="col-5">Cajas: </label>
                    <select required className="btn btn-outline-dark dropdown-toggle col-7" name="IdCaja" onChange={this.handleChangeCaja} defaultValue={this.state.IdCaja} aria-haspopup="true" aria-expanded="false" >{
                        this.state.dataCaj.cajasSucursal.map((obj) => {
                            return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option> 
                        })}
                    </select>
                </div>
                <div className="row form-group col-12">
                    <label className="col-5">Turnos: </label>
                    <select className="btn btn-outline-dark dropdown-toggle col-7" aria-haspopup="true" aria-expanded="false" >{
                        this.state.dataTur.turnos.map((obj) => {
                            return <option key={obj.IdTurnoCaja} value={obj.IdTurnoCaja}>{obj.FechaFin}</option> 
                        })}
                    </select>
                </div>
        </React.Fragment>
        )
    }
}
export default turnosDetalle;
