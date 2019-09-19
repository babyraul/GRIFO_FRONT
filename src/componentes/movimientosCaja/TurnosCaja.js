import React from 'react';
import PageLoading from '../PageLoading.js';
//Header
import Header from "../Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
//FormatoFecha
import Moment from 'react-moment';
//Modales
import Modal from "../../componentes/Modal.js";


class TurnosCaja extends React.Component{
    constructor(){
        super()
        this.state={
            show:false, //Es el que me permite activar o desactivar un componente del render
            statusModal: false,

//Datos del turno
            IdTurno: '', //Tiene que se de la apertura recién creada
            IdCaja:1,
            IdUsuario:1,
            IdSupervisorTurno:3,
            MontoInicial:'',
            ObservacionApertura:'',
//Datos del movimiento
            IdSupervisorMov:3, //Por ahora, se elige un usuario y se valida con su clave. Tiene que ver un tema de permisos, roles y usuarios para poder obtener el superviso que le dará el permiso para el movimiento
            TipoMovimiento:'Entrada',
            Monto:'0',
            Saldo:'200',
            Observacion:'',

            data: {
                movCajas:[]
            },
            loading: true,
            error:null,
        }
        this.obtenerMovimientos=this.obtenerMovimientos.bind(this)
        this.addMovimientoCaja = this.addMovimientoCaja.bind(this)
        this.LimpiarPantalla = this.LimpiarPantalla.bind(this)
        this.AperturarTurno = this.AperturarTurno.bind(this)
        this.ActivarMovimientos = this.ActivarMovimientos.bind(this)
        //Modal
        this.handleOpenModal = this.handleOpenModal.bind(this);
        this.handleCloseModal = this.handleCloseModal.bind(this);
        this.handleClickNuevo = this.handleClickNuevo.bind(this);
        
    }

    componentDidMount(){
        this.obtenerMovimientos()
    }

    addMovimientoCaja = async(e) => {
        e.preventDefault()
        //Aqui se va agregar el movimiento en base al turno 
        try{
            const res = await fetch(`/api/cajas`,{
                method:'POST',
                body: JSON.stringify({
                    IdTurno: this.state.IdTurno,
                    IdSupervisor: this.state.IdSupervisorMov,
                    TipoMovimiento:this.state.TipoMovimiento,
                    Monto:this.state.Monto,
                    Saldo:this.state.Saldo,
                    Observacion:this.state.Observacion           
                }),
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                }
            })        
            console.log(res.json())    
        }
        catch (err) {console.log(err)}
        this.obtenerMovimientos();
    }

    obtenerMovimientos = async () =>{
        this.LimpiarPantalla();

        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/${this.state.IdTurno}`);//El idTurno debe ser dinámico, se debe capturar el Idturno ni bien se crea una apertura - Puede ser enviado por props
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    LimpiarPantalla = () => {
        this.setState({
            IdSupervisorMov: 3, //Cambiar por el ID del supervisor que seleccione en el movimiento
            TipoMovimiento:"Entrada",
            Monto:'',
            Saldo:200, //Tiene que traerse del momento
            Observacion:""
        });
    }

    AperturarTurno = async(e) =>{ 
        //Aqui va todo el modal con la información para aperturar una caja
        e.preventDefault()
        console.log("eeee")
    }

    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show
        })
    }

    handleOpenModal = (e) => {
        this.setState({
            modalIsOpen:true
        })
    }
  
    handleCloseModal = (e) => {
        this.setState({modalIsOpen:false})
    }

    handleClickNuevo = (e)=>{
        this.setState({
            modalIsOpen:true
        })

    }

    handleChange = (event)=>{
        const {name,value}= event.target
        this.setState({
            [name]:value
        })
    }

    render(){
        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }
        // if(this.state.data.movCajas.length === 0){
        //     return (
        //         <div>
        //             <h4>No se encontraron registros...</h4>
        //         </div>
        //     );
        // }
        else{
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="Caja"
                        child="Detalles"
                    />
                        
                    <div className="container text-left">
                        <div className="row justify-content-md-center">
                            <div className="col col-lg-12"  >
                                <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Caja </div>
                                <div className="card-body">
                                <div className="row form-group col-12"> 
                                {/* div para el espaciado entre "Caja" y la seccion de "Lista de movimientos"  */}
                                    <div className="col-3"></div>
                                    <div className="col-3">
                                        <button onClick={this.handleClickNuevo}>Aperturar</button> 
                                        <Modal
                                            isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                        >
                                            {/* Aqui se manda el componente "AperturarCaja" por turno */}
                                            <TurnoApertura 
                                                state={this.state}
                                                handleChange = {this.handleChange}
                                                AperturarTurno = {this.AperturarTurno}
                                            />
                                        </Modal>
                                        {/* cambiar el onclick del boton de la linea anterior por "AperturarCerrarTurno" Se supone que si esta aperturado, el boton que se debe mostrar debe ser cerrar y visceversa */}
                                    </div>
                                </div>
                                {/* "Lista de Movimientos" con "Movimientos de Caja" */}
                                { this.state.show && 
                                <MovimientosCaja 
                                    state = {this.state} 
                                    addMovimientoCaja = {this.addMovimientoCaja}
                                    handleChange = {this.handleChange}
                                />}
                                
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </React.Fragment>
            )
        }
    }
}

class MovimientosCaja extends React.Component{
    render(){
        return(
            <div className="row form-group col-12">  
            <br/>
            <div className="col-4">
                Lista de Movimientos:
                <table className="table table-hover text-center">
                    <thead className="text-center bg-dark text-white">
                        <tr>
                            <th scope="col">Día - Hora</th>
                            <th scope="col">Tipo</th>
                            <th scope="col">Monto</th>
                            {/* <th scope="col">Saldo Actual</th> */}
                        </tr>
                    </thead>
                    <tbody>
                    {
                    this.props.state.data.movCajas.map((obj)=>{
                        return(
                            <tr key={obj.IdMovimientoCaja}>
                            <td><Moment format="MMM Do YY - h:mm:ss a">{obj.FechaHora}</Moment></td>
                            <td>{obj.Tipo}</td>
                            <td>{obj.Monto}</td>
                            {/* <td>{obj.Saldo}</td> */}
                        </tr>
                    )
                })
            }
            </tbody>
            </table>
            </div>
            {/* formulario para registrar un movimiento */}
            <form onSubmit={this.props.addMovimientoCaja} className="col col-8">
                <div className="card cardEmpresas bg-light col-12">
                    <div className=" bg-dark text-white text-center card-header">Movimientos de Caja</div>
                        <div className="card-body col-12">
                            <div className="col-12">
                                <label className="col-4">Tipo de Movimiento:</label>
                                <select required className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.props.handleChange} value={this.props.state.TipoMovimiento} aria-haspopup="true" aria-expanded="false" >
                                    <option value="Entrada" defaultValue>Entrada</option>
                                    <option value="Salida" >Salida</option>
                                </select>
                                <label className="col-2">Monto:</label>
                                <input className="col-3" name="Monto" onChange={this.props.handleChange} type="number" step="any" min="0" value={this.props.state.Monto}></input>
                                <br/>
                                <div className="row form-group col-12">
                                    
                                    <label className="col-4">Observación:</label>
                                    <textarea className="form-control col-8" rows="4" onChange={this.props.handleChange} name="Observacion" value={this.props.state.Observacion}></textarea>
                                </div>
                                <div className="col-10"></div>
                                <button className="col-2">Guardar</button>
                            </div>
                        </div>
                </div>
            </form>
        </div>
        )
    }
}

class TurnoApertura extends React.Component{ //Va todo el formulario de apertura de caja por turno
    render(){
        return(
            <React.Fragment>
                <form onSubmit={this.props.AperturarTurno}>
                    <div className="row form-group col-12">
                        <label className="col-6">Caja: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdCaja" onChange={this.props.handleChange} value={this.props.state.IdCaja} aria-haspopup="true" aria-expanded="false" >
                            <option value="1" defaultValue>Caja 1</option>
                            <option value="2" >Caja 2</option>
                            <option value="3">Caja 3</option>
                        </select>
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-6">Usuario: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdUsuario" onChange={this.props.handleChange} value={this.props.state.IdUsuario} aria-haspopup="true" aria-expanded="false" >
                            <option value="1" defaultValue>Usuario 1</option>
                            <option value="2" >Usuario 2</option>
                        </select>
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-6">Supervisor: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-6" name="IdSupervisorTurno" onChange={this.props.handleChange} value={this.props.state.IdSupervisorTurno} aria-haspopup="true" aria-expanded="false" >
                            <option value="3" defaultValue>Usuario 3</option>
                            <option value="4" >Usuario 4</option>
                        </select>
                    </div>


                    <div className="row form-group col-12">
                        <label className="col-6" >Monto Apertura: </label> 
                        <input 
                            name="MontoInicial" 
                            className="form-control col-6" 
                            type="number" step="any" min="0" 
                            value={this.props.state.MontoInicial}
                            onChange={this.props.handleChange} 
                            />
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-6" >Observación: </label> 
                        <textarea 
                            rows="4"
                            name="ObservacionApertura" 
                            className="form-control col-6" 
                            value={this.props.state.ObservacionApertura}
                            onChange={this.props.handleChange}
                            />
                    </div>

                    <button>Guardar</button>
                </form>
            </React.Fragment>
        )
    }
}

export default TurnosCaja;