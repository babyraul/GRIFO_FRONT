import React from 'react';
import PageLoading from '../PageLoading.js';
//Header
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
//FormatoFecha
import Moment from 'react-moment';

class MovimientosCaja extends React.Component{
    constructor(){
        super()
        this.state={
            data: {
                movCajas:[]
            },
            loading: true,
            error:null,
        }
        this.obtenerMovimientos=this.obtenerMovimientos.bind(this)
    }
    componentDidMount(){
        this.obtenerMovimientos()
    }
    obtenerMovimientos = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/cajas/6');//El idTurno debe ser dinámico, se debe capturar el Idturno ni bien se crea una apertura - Puede ser enviado por props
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
                        child="Detalles de Caja"
                    />
                        
                    <div className="container text-left">
                        <div className="row justify-content-md-center">
                            <div className="col col-lg-12"  >
                                <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Caja </div>
                                <div className="card-body">
                                <div className="row form-group col-12"> {/* div para dar el espaciado */}
                                    <div className="col-3"></div>
                                    <div className="col-3">
                                        <button>Cerrar</button> {/* Se supone que si esta aperturado, el boton que se debe mostrar debe ser cerrar y visceversa */}
                                    </div>
                                </div>
                                <div className="row form-group col-12">  {/* div para dar el espaciado */}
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
                                                    this.state.data.movCajas.map((obj)=>{
                                                        return(
                                                            <tr key={obj.IdMovimientoCaja}>
                                                            <td><Moment format="DD/MM/YYYY - HH:MM:SS">{obj.FechaHora}</Moment></td>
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
                                    <div className="col-8">
                                    {/* formulario para registrar un movimiento */}
                                        <label className="col-4">Tipo de Movimiento:</label>
                                        <select required id="TipoMovimiento" className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.props.handleChange} value={this.state.Sector} aria-haspopup="true" aria-expanded="false" >
                                            <option value="Entrada" defaultValue>Entrada</option>
                                            <option value="Salida" >Salida</option>
                                        </select>
                                        <label className="col-2">Monto:</label>
                                        <input className="col-3" type="number"></input>
                                        <label className="col-4">Observación:</label>
                                        <textarea class="form-control" rows="4" cols="50" ></textarea>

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
}

export default MovimientosCaja;