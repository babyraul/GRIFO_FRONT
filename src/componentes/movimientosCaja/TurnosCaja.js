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
            show:false, //Es el que me permite activar o desactivar los movimientos
//Modales
            modalIsOpen: false,
            modalIsOpenCierre:false,
//Datos del usuario
            IdUsuario:1,
            Usuario:'',
            IdSucursal:1,
            dataU: {
                Usuarios:[]
            },
//Datos del supervisor
            IdSupervisorTurno:'',       
            SupervisorTurno:'',
            Password:'',
            Confirmacion:false,//Para saber si los datos ingresados del supervisor que apertura el turno son correctos
//Cajas
            IdPuntoVenta:1, //Se debe poder obtener de algún lado (sesion - usuario, o de la misma pc)
            IdCaja:1,//Se debe poder obtener de algún lado (sesion - usuario, o de la misma pc)
            dataC:{
                Cajas:[]
            },
//Datos del turno
            IdTurno: '', //Tiene que se de la apertura recién creada
            //IdCaja 
            //IdUsuario
            //IdSupervisorTurno
            MontoInicial:'',
            MontoFinalEfectivoSistema:'', //Debe coger el monto final del turno actual
            MontoFinalEfectivoSistemaTemp:'',
//Datos del turno - CIERRE
            MontoFinalTarjetaCSistema:0,
            MontoFinalTarjetaDSistema:0,
            MontoFinalOtraTarjetaSistema:0,

            ObservacionApertura:'',
//Datos del movimiento
            IdSupervisorMov:'', //Por ahora, se elige un usuario y se valida con su clave. Tiene que ver un tema de permisos, roles y usuarios para poder obtener el superviso que le dará el permiso para el movimiento
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false,
            TipoMovimiento:'Seleccionar',
            Monto:0,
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
        //Modal Apertura
        this.handleOpenModal = this.handleOpenModal.bind(this);
        this.handleCloseModal = this.handleCloseModal.bind(this);
        this.handleClickNuevo = this.handleClickNuevo.bind(this);
        //Modal Cierre
        this.handleOpenModalCierre = this.handleOpenModalCierre.bind(this);
        this.handleCloseModalCierre = this.handleCloseModalCierre.bind(this);
        this.handleClickNuevoCierre = this.handleClickNuevoCierre.bind(this);
        //Usuarios
        this.obtenerUsuarios = this.obtenerUsuarios.bind(this);
        this.confirmaSupervisor = this.confirmaSupervisor.bind(this);
        this.confirmaSupervisorMov = this.confirmaSupervisorMov.bind(this);
        //Cajas
        this.obtenerCajas = this.obtenerCajas.bind(this);
        
    }

    componentDidMount(){
        
        //this.obtenerMovimientos()
    }
    confirmaSupervisor = async(e) => { //Debe mandar el Id del supervisor y la contraseña y en la base confirmar que está bien retornando un estado "coinciden" o "no coinciden"
        e.preventDefault()
    //Enviar Usuario y password para confirmar que es el supervisor
    //Retorna una confirmacion y se cambia el state "Confirmacion" 
    //Se habilita el boton guardar cambiando el state "showGuardarTurnoButton"
        try
            {
                fetch('/api/cajas/user/validar',{
                    method:'POST',
                    body:JSON.stringify({
                        Usuario: this.state.SupervisorTurno,
                        Password: this.state.Password  
                    }),
                    headers:{
                        'Accept':'application/json',
                        'Content-Type':'application/json'
                    }
                })
                .then(res=>res.json())
                .then(data=>{
                    console.log(data.IdUsuario)
                    this.setState({
                        IdSupervisorTurno: data.IdUsuario,
                        Confirmacion: data.respuesta
                    })
                }
                )
                .catch(err=>console.log(err))  
            }
        catch (err) {console.log(err)}
    }

    confirmaSupervisorMov = async(e) => { //Debe mandar el Id del supervisor y la contraseña y en la base confirmar que está bien retornando un estado "coinciden" o "no coinciden"
    e.preventDefault()
//Supervisor del movimiento de caja (E/S)
    try
        {
            fetch('/api/cajas/user/validar',{
                method:'POST',
                body:JSON.stringify({
                    Usuario: this.state.SupervisorMov,
                    Password: this.state.PasswordMov  
                }),
                headers:{
                    'Accept':'application/json',
                    'Content-Type':'application/json'
                }
            })
            .then(res=>res.json())
            .then(data=>{ 
                
                this.setState({
                    IdSupervisorMov: data.IdUsuario,
                    ConfirmacionMov: data.respuesta
                })
            }
            )
            .catch(err=>console.log(err))  
           
        }
    catch (err) {console.log(err)}
}

    obtenerCajas = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/cajas/${this.state.IdPuntoVenta}`);//El idSucursal debe ser dinámico, se debe capturar de algun lado ni bien se crea una apertura (sesión) - Puede ser enviado por props
            const data = await response.json();
            this.setState({
                loading: false,
                dataC: data
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerUsuarios = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/users/${this.state.IdSucursal}`);//El idSucursal debe ser dinámico, se debe capturar de algun lado ni bien se crea una apertura (sesión) - Puede ser enviado por props
            const data = await response.json();
            this.setState({
                loading: false,
                dataU: data
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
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
                    Saldo:this.state.MontoFinalEfectivoSistemaTemp,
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
        this.setState({
            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistemaTemp,
            TipoMovimiento:'Seleccionar'
        })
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
            IdSupervisorMov: '', //Cambiar por el ID del supervisor que seleccione en el movimiento
            TipoMovimiento:'Seleccionar',
            Monto:0,
            MontoFinalEfectivoSistemaTemp:this.state.MontoFinalEfectivoSistema,
            Observacion:"",
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false
        });
    }

    AperturarTurno = async(e) =>{ 
        //Aqui va todo el modal con la información para aperturar una caja
        e.preventDefault()
        try{
            const res = await fetch(`/api/cajas/aperturar/turno`,{
                method:'POST',
                body: JSON.stringify({
                    IdCaja: this.state.IdCaja, 
                    IdUsuario: this.state.IdUsuario, 
                    IdSupervisor: this.state.IdSupervisorTurno, 
                    MontoInicial: this.state.MontoInicial,  
                    Observacion: this.state.ObservacionApertura         
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            const rpta = await res.json() //Es una promesa, se usa await para recibir el resultado de la funcion JSON
            this.setState({
                IdTurno: rpta[0].IdTurnoCaja
            })

              
        }
        catch (err) {console.log(err)}
        this.ActivarMovimientos()
        this.handleCloseModal()
    }

    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show,
            MontoFinalEfectivoSistema:this.state.MontoInicial,
            MontoFinalEfectivoSistemaTemp:this.state.MontoInicial
        })
    }

    handleOpenModal = () => {
        this.setState({
            modalIsOpen:true
        })
    }
  
    handleCloseModal = () => {
        this.setState({
            modalIsOpen:false, 
            Confirmacion:false
        })

    }

    handleClickNuevo = ()=>{
        this.setState({
            modalIsOpen:true
        })
        this.obtenerUsuarios() //Cuando le das click al boton recien te trae los usuarios
        this.obtenerCajas()
    }

    handleOpenModalCierre = (e) => {
        this.setState({
            modalIsOpenCierre:true
        })
    }
  
    handleCloseModalCierre = (e) => {
        this.setState({
            modalIsOpenCierre:false
        })

    }

    handleClickNuevoCierre = (e)=>{
        this.setState({
            modalIsOpenCierre:true
        })
    }

    handleChange = (event)=>{
        const {name,value}= event.target
        this.setState({
            [name]:value
        })
        //console.log(event.target.name," - ",event.target.value)
    }

    handleChangeTipoMovimiento = (e)=>{
        
        if(e.target.value === "Entrada"){
            this.setState({
                MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema) + parseFloat(this.state.Monto)
            })
        }else{
            if(e.target.value === "Salida"){
                this.setState({
                    MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto)
                })
            }else{
                this.setState({
                    MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema)
                })
            }
        }
        this.setState({
            TipoMovimiento: e.target.value
        })
    }
    handleChangeMonto = (event) => {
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
                                    <div className="col-5"></div>
                                    <div className="col-5">
                                    { !this.state.show && <button className="col-5" onClick={this.handleClickNuevo}>Aperturar</button> }
                                        <Modal
                                            isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                        >
                                            {/* Aqui se manda el componente "AperturarCaja" por turno */}
                                            <TurnoApertura 
                                                state={this.state}
                                                handleChange = {this.handleChange}
                                                AperturarTurno = {this.AperturarTurno}
                                                obtenerUsuarios = {this.obtenerUsuarios}
                                                confirmaSupervisor = {this.confirmaSupervisor}
                                            />
                                        </Modal>
                                        {/* cambiar el onclick del boton de la linea anterior por "AperturarCerrarTurno" Se supone que si esta aperturado, el boton que se debe mostrar debe ser cerrar y visceversa */}
                                    </div>
                                </div>
                                {/* "Lista de Movimientos" con "Movimientos de Caja" */}
                                { this.state.show && 
                                <MovimientosCaja 
                                    handleClickNuevo = {this.handleClickNuevo}
                                    state = {this.state} 
                                    addMovimientoCaja = {this.addMovimientoCaja}
                                    confirmaSupervisorMov = {this.confirmaSupervisorMov}
                                    handleChange = {this.handleChange}
                                    handleChangeTipoMovimiento = {this.handleChangeTipoMovimiento}
                                    handleChangeMonto = {this.handleChangeMonto}
                                    modalIsOpenCierre = {this.modalIsOpenCierre}
                                    handleClickNuevoCierre = {this.handleClickNuevoCierre}
                                    handleCloseModalCierre = {this.handleCloseModalCierre}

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
                            <th scope="col">Autorizó</th>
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
                            <td>{obj.Supervisor}</td> 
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
                    <div className=" bg-dark text-white text-center card-header">Movimientos de Caja en Efectivo</div>
                        <div className="card-body col-12">
                            <div className="col-12">
                                <label className="col-2">Monto:</label>
                                <input className="col-2" name="Monto" onChange={this.props.handleChangeMonto} type="number" step="any" min="1" max={this.props.state.MontoFinalEfectivoSistema} value={this.props.state.Monto}></input>
                                <label className="col-3">Movimiento:</label>
                                <select required className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.props.handleChangeTipoMovimiento} value={this.props.state.TipoMovimiento} aria-haspopup="true" aria-expanded="false" >
                                    <option value="Seleccionar">Seleccionar</option>
                                    <option value="Entrada" >Entrada</option>
                                    <option value="Salida" >Salida</option>
                                </select>
                                <label className="col-2" defaultValue={this.props.state.MontoFinalEfectivoSistemaTemp}>_Saldo_ {this.props.state.MontoFinalEfectivoSistemaTemp}</label>
                                <div className="row form-group col-12"></div> {/* Salto de linea antes de 'observacion' en el formulario 'Movimiento de Caja' */}
                                <div className="row form-group col-12">
                                    <label className="col-4">Observación:</label>
                                    <textarea className="form-control col-8" rows="4" onChange={this.props.handleChange} name="Observacion" value={this.props.state.Observacion}></textarea>
                                </div>
                                <div className="row form-group col-12">
                                    <label className="col-3">Supervisor: </label>
                                    <input type="text" className="form-control col-3" name="SupervisorMov" value={this.props.state.SupervisorMov} placeholder="Usuario" onChange={this.props.handleChange}></input>
                                    <label className="col-3">Contraseña: </label>
                                    <input type="password" className="form-control col-3" name="PasswordMov" value={this.props.state.PasswordMov} placeholder="Contraseña" onChange={this.props.handleChange}></input>
                                    <div className="col-10"></div>
                                    <button className="badge badge-light col-2" onClick={this.props.confirmaSupervisorMov}>Confirmar</button> {/* Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar */}
                                </div>
                                <div className="col-10"></div>
                                { this.props.state.ConfirmacionMov && <button className="col-2">Guardar</button> }
                            </div>
                        </div>
                </div>
            </form>
                <div className="col-12"><br/></div>
                <div className="col-5"></div>
                <button className="col-2" onClick={this.props.handleClickNuevoCierre} >Cerrar</button> 
                <Modal
                    isOpen={this.props.state.modalIsOpenCierre} onClose={this.props.handleCloseModalCierre}
                >
                    {/* Aqui se manda el componente "TurnoCerrar" por turno */}
                    <TurnoCierre 
                        state={this.props.state}
                        handleChange = {this.props.handleChange}

                        />
                    </Modal>
                <div className="col-5"></div>
        </div>
        )
    }
}

class TurnoApertura extends React.Component{ //Va todo el formulario de apertura de caja por turno
    render(){
        return(
            <React.Fragment>
                <form>
                    <div className="row form-group col-12">
                        <label className="col-5">Caja: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-7" name="IdCaja" onChange={this.props.handleChange} value={this.props.state.IdCaja} aria-haspopup="true" aria-expanded="false" >{
                            this.props.state.dataC.Cajas.map((obj) => {
                                return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.MAC}</option> 
                            })}
                        </select>
                    </div>

                    <div className="row form-group col-12">
                        {/* Debe seleccionar los usuarios con rol vendedor */}
                        <label className="col-5">Usuario: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-7" name="IdUsuario" onChange={this.props.handleChange} value={this.props.state.IdUsuario} aria-haspopup="true" aria-expanded="false" >{
                            this.props.state.dataU.Usuarios.map((obj) => {
                                return <option key={obj.IdUsuario} value={obj.IdUsuario}>{obj.Usuario}</option> 
                            })}
                        </select>
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-5">Supervisor: </label>
                        <input type="text" className="form-control col-7" name="SupervisorTurno" placeholder="Usuario" onChange={this.props.handleChange}></input>
                        
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-5">Contraseña: </label>
                        <input type="password" className="form-control col-4" name="Password" placeholder="Contraseña" onChange={this.props.handleChange}></input>
                        <div className="col-1"></div>
                        <button className="badge badge-light col-2" onClick={this.props.confirmaSupervisor}>Confirmar</button> {/* Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar */}
                    </div>
                </form>
                    
                    { this.props.state.Confirmacion && 
                    <div>
                    <div className="row form-group col-12">
                        <label className="col-5" >Monto Apertura: </label> 
                        <input 
                            name="MontoInicial" 
                            className="form-control col-7" 
                            type="number" step="any" min="0" 
                            value={this.props.state.MontoInicial}
                            onChange={this.props.handleChange} 
                            />
                    </div>

                    <div className="row form-group col-12">
                        <label className="col-5" >Observación: </label> 
                        <textarea 
                            rows="4"
                            name="ObservacionApertura" 
                            className="form-control col-7" 
                            value={this.props.state.ObservacionApertura}
                            onChange={this.props.handleChange}
                            />
                    </div>
                    <button onClick={this.props.AperturarTurno}>Guardar</button>
                    </div>
                    
                    }
            </React.Fragment>
        )
    }
}

class TurnoCierre extends React.Component{ //Va todo el formulario de cierre de caja por turno
    render(){
        return(
            <React.Fragment>
                <form >
                    {/* Se va a mostrar el MONTO INICIAL, LOS MONTOS FINALES DEL SISTEMA y se va a ingresa MONTOS FISICOS, En una TABLA, para saber si cuadran */}
                    <div className="col-4"></div>
                        <label>Monto Apertura: {this.props.state.MontoInicial} </label> 
                    <table className="table table-hover">
                        <thead className="text-center bg-dark text-white col-12">
                            <tr>
                                <th scope="col">Tipo de monto</th>
                                <th scope="col" align="center">Monto Sistema</th>
                                <th scope="col" > Monto Físico</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Efectivo</td>
                                <td align="center">{this.props.state.MontoFinalEfectivoSistema}</td>
                                <td>
                                    <input type="number" placeholder="Monto Físico"></input>
                                </td>
                            </tr>
                            <tr>
                                <td>Tarjeta Crédito  </td>
                                <td align="center">{this.props.state.MontoFinalTarjetaCSistema}</td>
                                <td>
                                    <input type="number" placeholder="T. Crédito"></input>
                                </td>
                            </tr>
                            <tr>
                                <td>Tarjeta Débito </td>
                                <td align="center">{this.props.state.MontoFinalTarjetaDSistema}</td>
                                <td>
                                    <input type="number" placeholder="T. Débito"></input>
                                </td>
                            </tr>
                            <tr>
                                <td>Otra Tarjeta </td>
                                <td align="center">{this.props.state.MontoFinalOtraTarjetaSistema}</td>
                                <td>
                                    <input type="number" placeholder="Otra Tarjeta"></input>
                                </td>
                            </tr>
                        </tbody>
                    </table>  
                    <div className="col-4"></div>
                        <label>Monto Final Total: {this.props.state.MontoFinalEfectivoSistema +
                                                    this.props.state.MontoFinalTarjetaCSistema +
                                                    this.props.state.MontoFinalTarjetaDSistema +
                                                    this.props.state.MontoFinalOtraTarjetaSistema} </label> 
                </form>
            </React.Fragment>
        )
    }
}

export default TurnosCaja;