import React from 'react';
import PageLoading from '../PageLoading.js';
//Header
import Header from "../Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
//FormatoFecha
import Moment from 'react-moment';

class TurnosCaja extends React.Component{
    constructor(){
        super()
        this.state={

            show:false, //Es el que me permite activar o desactivar un componente del render

            IdTurno: 6, //Tiene que se de la apertura recién creada
            IdSupervisor:3, //Tiene que ver un tema de permisos, roles y usuarios para poder obtener el superviso que le dará el permiso para el movimiento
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
        this.AperturarCerrarTurno = this.AperturarCerrarTurno.bind(this)
        this.ActivarMovimientos = this.ActivarMovimientos.bind(this)
        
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
                    IdSupervisor: this.state.IdSupervisor,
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
            IdSupervisor: 3, //Cambiar por el ID del supervisor que seleccione en el movimiento
            TipoMovimiento:"Entrada",
            Monto:'',
            Saldo:200, //Tiene que traerse del momento
            Observacion:""
        });
    }

    AperturarCerrarTurno = () =>{ 
        //Aqui va todo el modal con la información para aperturar una caja
        
    }

    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show
        })
    }

    handleChange = (event)=>{
        const {name,value}= event.target
        this.setState({
            [name]:value
        })
        console.log(event.target.value);
    }

    render(){
        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }
        if(this.state.data.movCajas.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                </div>
            );
        }else{
            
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
                                        <button onClick={this.ActivarMovimientos }>Aperturar</button> 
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

export default TurnosCaja;