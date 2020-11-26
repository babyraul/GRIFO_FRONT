import React from "react"
import NotasCDForm from "./NotasCDForm"
import PageLoading from '../PageLoading'
import swal from "sweetalert"
import {formatDate} from "../../Global"
import moment from 'moment';

class NotasCDFormController extends React.Component {
    
    constructor() {
        super()
        this.state={
            loading: true,
            error: null,

            form: {
                TipoNCD: "1",
                IdTipoNCD: "1",
                SerieCE: "",
                NumeroCE: "",
                SerieCD: "",
                NumeroCD: "",
                FechaEmision: new Date(), 
                FechaEmisionCE: null,
                IdRegistroVenta: null,
                IdSucursal: null,
                IdTurnoCaja: null,
                Descripcion: "",

                modalListRVIsOpen: false,
                accion: "",

            },
            dataTipoNCDFilter: [],


        }
    }

    async componentDidMount(){
        await this.getTiposFilter(1);
    }

    getTiposFilter = async (tipo)=>{
        debugger
        this.setState({ loading: true, error: null });
        try {
            debugger
            const result = this.props.dataTipoNCD.filter(item => parseInt(item.TipoNCD) === parseInt(tipo));

            this.setState({
                loading: false,
                dataTipoNCDFilter: result
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    onChangeTipoNCD = async (e) => {
        debugger
        this.setState({
            // dataTipoNCDFilter: [],
            form: {
                ...this.state.form,
                TipoNCD: e.target.value,
            }
        })
        await this.getTiposFilter(e.target.value);
    }

    onChangeDescripcion = async (e) => {
        this.setState({
            form: {
                ...this.state.form,
                Descripcion: e.target.value,
            }
        })
    }

    onChangeInput = async (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.value,
            }
        })
    }

    onChangeTipoNCDdetalle = async (e) => {
        this.setState({
            form: {
                ...this.state.form,
                IdTipoNCD: e.target.value,
            }
        })
    }
    
    handleClickBuscarRV = async () => {
        try {
            //verificamos comprobante por serie y numero
            const {SerieCE, NumeroCE} = this.state.form
            debugger
            if( SerieCE === "" || NumeroCE === ""){
                swal({
                    title: 'Atención.!',
                    text: `Ingrese Serie y Número del Comprobante Electrónico...`,
                    icon:'warning'
                })
            }else{
                const res = await fetch(`/api/notascd/itemrv/${1}/${SerieCE.toUpperCase()}/${parseInt(NumeroCE)}`);
                const datares = await res.json();
                if(datares.IdRegistroVenta === -1){
                    swal({
                        title: 'Atención.!',
                        text: `Comprobante Electrónico: ${SerieCE.toUpperCase()}-${NumeroCE} no encontrado...`,
                        icon:'warning'
                    })
                }else{
                    this.setState({
                        form: {
                            ...this.state.form,
                            IdRegistroVenta: datares.IdRegistroVenta,
                            SerieCE: datares.SerieCE,
                            NumeroCE: datares.NumeroCE
                        }
                    })
                }
            }

        } catch (error) {
            
        }
    }

    handleClickSeleccionarRV = () => {
        // console.log('ingreso')
        this.setState({
            form: {
                ...this.state.form,
                modalListRVIsOpen:true,
                accion: 'BuscarRV'
            }
        })
    }

    handleCloseModalRV= () => {
        this.setState({
            form:{
                ...this.state.form,
                modalListRVIsOpen:false,
            }
        })
    }

    handleSubmit = async (e) => {
        debugger

        if(this.state.form.SerieCE !='' && this.state.form.NumeroCE !='' && this.state.form.IdRegistroVenta !=null)
        {
            //verificando si está en el plazo previsto de 6 días para poder la NOTA DE CREDITO ANULACION
            const ff = moment(new Date());
            const fi = moment(this.state.form.FechaEmisionCE,'DD-MM-YYYY')
            const diferencia = ff.diff(fi, 'days')          
            // if(diferencia >= 100){
            //     swal({
            //       title:`Emisión de Nota de Crédito`,
            //       text: `El Comprobante Electrónico ${this.state.form.SerieCE}-${this.state.form.NumeroCE}, tiene Fecha de Emisión ${this.state.form.FechaEmisionCE} y supera el período de envío dentro de los (6) días.`,
            //       icon:'info'
            //     })
            // }else{
                await this.crearNotaCD();
            // }
            
        }else{
            // 3. alerta de información incompleta
            const r = this.props.accion =='Nuevo'?"Crear":"Actualizar";
            swal({
                title: 'Atención.!',
                text: `No se puede ${r} la Nota de Crédito, información incompleta...`,
                icon:'error'
            })
        }
    }

    crearNotaCD = async () => {
        try {
            debugger
            //verificamos turno
            const res = await fetch(`/api/cajas/verificar/Turno`);
            const dataTurno = await res.json();
            this.setState({
                form:{
                    ...this.state.form,
                    IdTurnoCaja: dataTurno.Turno ? dataTurno.Turno[0][0].IdTurnoCaja : null,
                }
            })
            // crear registro nc
            debugger
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdNotasCD: '1',
                    IdRegistroVenta: parseInt(this.state.form.IdRegistroVenta),
                    FechaEmision: formatDate(this.state.form.FechaEmision,'yyyy-mm-dd'),
                    // FechaEmision: moment(this.state.form.FechaEmision,"YYYY-MM-DDTHH:mm:ss"),
                    IdTurnoCaja: parseInt(this.state.form.IdTurnoCaja),
                    NumeroCE: this.state.form.NumeroCE,
                    SerieCE: this.state.form.SerieCE,
                    Estado: 'PENDIENTE',
                    Tipo: 'NC',
                    IdTipoNCD: parseInt(this.state.form.IdTipoNCD),
                    IdSucursal: parseInt(this.state.form.IdSucursal), 
                    Descripcion: this.state.form.Descripcion,
                })
            };
            
            const response = await fetch(`/api/notascd/add/`, config);
            const rpta = await response.json();
            
            if(rpta.respuesta != -1) // creó correctamente
            {
                debugger
                await this.props.onClose()
                swal({
                    title: 'Atención...! ',
                    text: `Nota de Crédito Creada`,
                    icon:'success'
                })
                await this.props.sendxml(parseInt(this.state.form.IdRegistroVenta))
                // await this.props.getListaNotasCD(1)
                
                
            }else{
                this.props.onClose()
                swal({
                    title: 'Atención..!',
                    text: `Error al Crear la Nota de Crédito...`,
                    icon:'error'
                })
            }
            

        } catch (error) {
            console.log(error.message)
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    // async sendxml(IdRegistroVentas) {
    //     debugger
    //     try {
    //       // console.log("Before1");
    
    //       const response = await fetch(`/api/configFactElectronica/ce/enviarnc/${IdRegistroVentas}`);
    //       const rpta = await response.json();
    //       if(!rpta.success){
    //         swal({
    //           title: 'Error de Envío ',
    //           text: `El Comprobante Electrónico no fué enviado al Operador`,
    //           icon:'warning'
    //         })
    //       }else{
    //         swal({
    //           title: 'Envío Satisfactorio...! ',
    //           text: `El Comprobante NC fué enviado al Operador verifique el Código de Respuesta`,
    //           icon:'success'
    //         })
    //       }
    
    //     } catch (error) {
    //       this.setState({ error, isLoading: false });
    //     }
    //   }

    render(){
        debugger
        if(this.state.dataTipoNCDFilter.length === 0){
            return <PageLoading/>
        }
        return (
            <NotasCDForm
                dataTipoNCDFilter = {this.state.dataTipoNCDFilter}
                onChangeTipoNCD = {this.onChangeTipoNCD}
                onChangeTipoNCDdetalle = {this.onChangeTipoNCDdetalle}
                onChangeDescripcion = {this.onChangeDescripcion}
                onChangeInput = {this.onChangeInput}
                form = {this.state.form}

                handleClickBuscarRV = {this.handleClickBuscarRV}
                handleClickSeleccionarRV = {this.handleClickSeleccionarRV}
                handleCloseModalRV = {this.handleCloseModalRV}
                handleSubmit = {this.handleSubmit}
            />
        )
    }
}

export default NotasCDFormController