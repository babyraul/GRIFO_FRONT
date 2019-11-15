import React from 'react';

//ListaMovimientosPorTurno
import ListMovimientos from "../movimientosCaja/ListaMovimientosPorTurno.js"

//Header
import Header from "../Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class turnosDetalle extends React.Component{
    constructor(){
        super()
        this.state={
            //Info de las cajas por sucursal
            IdCaja:0,
            dataCaj: {
                cajasSucursal:[]
            },
            //Info de los turnos por caja
            IdTurno:1,
            dataTur: {
                turnos:[]
            },
            //Info de movimientos por turnos
            IdMovimientos: 1,
            data: {
                movCajas:[]
            },
            //Info de usuarios por sucursal
            IdUsuario:1,
            dataUser: {
                usuariosSucursal:[]
            },
            modalIsOpen: false,
            btnVerDetallesMov:true, //Se encarga de ver si se muestra o no el boton ver detalles movimiento en la lista. Acá SI es necesario ver detalles el movimiento
            fechaBusqueda:'', //Buscar los turnos desde una fecha
            //confirmar si hay data o hay un error
            loading: true,
            error:null,
        }
        this.obtenerCajas = this.obtenerCajas.bind(this);
        this.obtenerTurnos = this.obtenerTurnos.bind(this);
        this.obtenerUsuarios = this.obtenerUsuarios.bind(this);
        this.obtenerMovimientos = this.obtenerMovimientos.bind(this);
        this.handleChangeFechaBusqueda = this.handleChangeFechaBusqueda.bind(this);
        this.handleChangeUsuario = this.handleChangeUsuario.bind(this);
        this.ToDay = this.ToDay.bind(this)
    }

    componentDidMount(){
        this.obtenerCajas();
        this.obtenerUsuarios();
        this.ToDay();
    }

    obtenerCajas = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/cajas/`); //Trae Cajas por Sucursal
            const data = await response.json();
            this.setState({
                loading: false,
                dataCaj: data
            })
           //console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerUsuarios = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/usuarios`); //Trae turnos por Sucursal
            const data = await response.json();
            this.setState({
                loading: false,
                dataUser: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerTurnos = async(IdCaja) => {
        console.log("turnosOb")
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/turnosCaj/${IdCaja}/${this.state.fechaBusqueda}/${this.state.IdUsuario}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTur: data
            })
           console.log("turnos: ",data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerMovimientos = async (IdTurno) =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/movimientosTurno/${IdTurno}`);
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
            //console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    handleOpenModal = () => {
        this.setState({
            modalIsOpen:true
        })
    }
  
    handleCloseModal = () => {
        this.setState({
            modalIsOpen:false
        })

    }

    handleClickNuevo = (e) =>{
        const {name,value}= e.target
        this.setState({
            modalIsOpen:true,
            [name]:value
        })
    }

    handleChangeCaja = (e)=>{
        this.setState({
            IdCaja:e.target.value
        })
        if(e.target.value == 0){
            this.setState({
                IdTurno: 0,
            })
        }
        this.obtenerTurnos(e.target.value);
        this.obtenerMovimientos(0);
    }

    handleChangeUsuario = async(e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/turnosCaj/${this.state.IdCaja}/${this.state.fechaBusqueda}/${e.target.value}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTur: data
            })
           console.log("turnos: ",data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
        this.obtenerMovimientos(0);
    }

    handleChangeTurno = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        //console.log(e.target.value)
        this.obtenerMovimientos(e.target.value);
    }

    handleChangeFechaBusqueda = async(e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/turnosCaj/${this.state.IdCaja}/${e.target.value}/${this.state.IdUsuario}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTur: data
            })
           console.log("turnos: ",data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
        this.obtenerMovimientos(0);
    }
    //Trae la fecha actual
    ToDay = () => {
        let today = new Date();
        let hoy = ''.concat(today.getFullYear())
        //Mes
        if((today.getMonth()+1) < 10){
            hoy = hoy.concat('-0',(today.getMonth()+1))
        } else{
            hoy = hoy.concat('-',(today.getMonth()+1))
        }
        //Día
        if((today.getDate()) < 10){
            hoy = hoy.concat('-0',(today.getDate()))
        } else{
            hoy = hoy.concat('-',(today.getDate()))
        }
        console.log(hoy)
        return hoy;
    }

    render(){
        return(
            <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="Turnos"
                    child="Detalles"
                />
                <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col col-lg-12"  >
                                <div className="card cardEmpresas bg-light ">
                                    <div className=" bg-dark text-white text-center card-header">Movimientos por Turno </div>
                                    <div className="card-body">
                                        <div className="row form-group col-12">
                                            <div className="col-6">
                                                <div className="row form-group col-12">
                                                    <label className="col-3">Desde: </label>
                                                    <input required name="fechaBusqueda" className="empresa_input col-6" onChange={this.handleChangeFechaBusqueda} defaultValue={this.state.fechaBusqueda} type="date" max={this.ToDay()} />
                                                </div>
                                                <div className="row form-group col-12">
                                                    <label className="col-3">Cajas: </label>
                                                    <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdCaja" onChange={this.handleChangeCaja} defaultValue={this.state.IdCaja} aria-haspopup="true" aria-expanded="false" >
                                                        <option defaultValue value={0}>Seleccionar Caja</option>
                                                        {
                                                            this.state.dataCaj.cajasSucursal.map((obj) => {
                                                                return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option> 
                                                        })}
                                                    </select>
                                                </div>
                                                <div className="row form-group col-12">
                                                    <label className="col-3">Usuario: </label>
                                                    <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdUsuario" onChange={this.handleChangeUsuario} defaultValue={this.state.IdUsuario} aria-haspopup="true" aria-expanded="false" >
                                                        <option defaultValue value={0}>Todos</option>
                                                        {this.state.dataUser.usuariosSucursal.map((obj) => {
                                                            return <option key={obj.IdUsuario} value={obj.IdUsuario}>{obj.Usuario}</option>
                                                        })}
                                                    </select>
                                                </div>  
                                                <div className="row form-group col-12">
                                                    <label className="col-3">Turnos: </label>
                                                    <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdTurno" onChange={this.handleChangeTurno} defaultValue={this.state.IdTurno} aria-haspopup="true" aria-expanded="false" >
                                                        <option defaultValue value={0}>Seleccionar Turno</option>
                                                        {this.state.dataTur.turnos.map((obj) => {
                                                            if(obj.FechaFin !== null){
                                                                return <option key={obj.IdTurnoCaja} value={obj.IdTurnoCaja}>{obj.FechaFin}</option> 
                                                            } else {
                                                                return <option key={obj.IdTurnoCaja} value={obj.IdTurnoCaja}>Turno en curso</option> 
                                                            }
                                                        })}
                                                    </select>
                                                </div>   
                                            </div>
                                            <div className="col-6">
                                                <div className="row form-group col-12">
                                                    <ListMovimientos 
                                                        state = {this.state}
                                                        handleClickNuevo = {this.handleClickNuevo}
                                                        handleCloseModal = {this.handleCloseModal}
                                                        handleOpenModal = {this.handleOpenModal}
                                                    />
                                                </div>
                                            </div>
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
export default turnosDetalle;
