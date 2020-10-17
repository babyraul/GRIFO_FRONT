import React from 'react';
import PageLoading from '../PageLoading.js';
//Modales
import Modal from "../../componentes/Modal.js";
//Logos Tarjetas
import VisaLogo from "../images/TarjetasLogo/Visa-LogoPequeño.png";
import MasterCardLogo from "../images/TarjetasLogo/MasterCardLogoPequeño.png";
import AmericanLogo from "../images/TarjetasLogo/AmericanExpressLogoPequeño.png";
import EfectivoLogo from "../images/TarjetasLogo/LogoEfectivo.png";
import otrasTarjetas from "../images/TarjetasLogo/otrasTarjetas.png";
import credito from "../../pages/RegistroVentas/images/credito.png"; //C:\Users\Programador_3\Backend\contatrib-front-react\src\pages\RegistroVentas\images\credito.png
//Billetes
import Doscientos from "../images/TarjetasLogo/200Pequeño.png";
import Cien from "../images/TarjetasLogo/100Pequeño.png";
import Cincuenta from "../images/TarjetasLogo/50Pequeño.png";
import Veinte from "../images/TarjetasLogo/20Pequeño.png";
import Diez from "../images/TarjetasLogo/10Pequeño.png";
//Monedas
import Cinco from "../images/TarjetasLogo/5Pequeño.png"
import Dos from "../images/TarjetasLogo/2Pequeño.png"
import Uno from "../images/TarjetasLogo/1Pequeño.png"
import CincuentaM from "../images/TarjetasLogo/05Pequeño.png"
import VeinteM from "../images/TarjetasLogo/02Pequeño.png"
import DiezM from "../images/TarjetasLogo/01Pequeño.png"
//ListaMovimientosPorTurno
import ListMovimientos from "./ListaMovimientosPorTurno.js"
//Pdf
import jsPDF from "jspdf";
import { Style, Section } from "../../pages/RegistroVentas/ClasesImpresion.js";
import Notify from '../Notify';
import { isNull } from 'util';
import { tsMethodSignature } from '@babel/types';
import {loadLogoByRUC} from "../../helpers/funcionesGlobales";
import { BotonLetrasVerdeOscuro,BotonCheck,BotonCerrarCajaLetras,BotonAperturar, BotonAdd} from "../Plantillas/Botones";



class AperturarTurnosMovcaja extends React.Component{
    constructor(){
        super()
        this.state={
            show:false, //Es el que me permite activar o desactivar los movimientos
            dataTur: {
                Turno:[]
            },
//Modales
            modalIsOpen: false,
            modalIsOpenConfirmarSupervisor: false,
            modalIsOpenCierre:false,
//Datos del usuario
            //IdUsuario:1,//Se borrará cuando se obtenga el ID del usuario registrado
            //Usuario:'',//Se borrará cuando se obtenga el ID del usuario registrado
            //IdSucursal:1,//Se borrará cuando se obtenga el ID del usuario registrado
           // dataU: { //Se borrará cuando se obtenga el ID del usuario registrado
            //    Usuarios:[]
            //},
//Datos del supervisor
            IdSupervisorTurno:'',       
            SupervisorTurno:'',
            Password:'',
            Confirmacion:false,//Para saber si los datos ingresados del supervisor que apertura el turno son correctos
//Cajas
            IdPuntoVenta:1, //Se debe poder obtener de algún lado (sesion - usuario, o de la misma pc)
            IdCaja:0,//Se debe poder obtener de algún lado (sesion - usuario, o de la misma pc)
            dataC:{
                Cajas:[]
            },
//Datos del turno
            //IdTurno: '', //Tiene que se de la apertura recién creada
            //IdCaja 
            //IdUsuario
            btnVerDetallesMov:false, //Se encarga de ver si se muestra o no el boton ver detalles movimiento en la lista. Acá no es necesario ver detalles el movimiento
            GuardarEnAperturarCaja:true,
            MontoInicial:0,
            MontoVentasEfectivoSistema:0, //
            MontoVentasContadoTotalSistema:0,
            MontoFinalCreditoSistema:0,
            MontoFinalEfectivoSistema:'', //Debe coger el monto final del turno actual
            MontoFinalEfectivoFisico:0,
            MontoFinalEfectivoSistemaTemp:'',
//Datos del turno - CIERRE
            MontoFinalTarjetaMasterCardSistema:0,
            MontoFinalTarjetaVisaSistema:0,
            MontoFinalTarjetaAmericanSistema:0,
            MontoFinalOtraTarjetaSistema:0,
            MontoFinalTarjetaMasterCardFisico:0,
            MontoFinalTarjetaVisaFisico:0,
            MontoFinalTarjetaAmericanFisico:0,
            MontoFinalOtraTarjetaFisico:0,

            MontoFinalTotal:0,
            MontoEntradas:0,
            MontoSalidas:0,

            ObservacionApertura:'',
//Datos del movimiento
            tipoObtenerMovimientos:'Entrada',  
            IdSupervisorMov:null, //Por ahora, se elige un usuario y se valida con su clave. Tiene que ver un tema de permisos, roles y usuarios para poder obtener el superviso que le dará el permiso para el movimiento
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false,
            TipoMovimiento:'Entrada',
            Monto:0,
            Observacion:'',
            cargaronMovimientos:false,
//Billetes
            billetes200:0,
            billetes100:0,
            billetes50:0,
            billetes20:0,
            billetes10:0,
//Monedas
            monedas5:0,
            monedas2:0,
            monedas1:0,
            monedas05:0,
            monedas02:0,
            monedas01:0,
//Arqueo
            ArqueoShow:true,
            SupEnMov: true,
            
            data: {
                movCajas:[]
            },
//Montos
            dataM: {
                Montos:[]
            },
//Pdf
            dataPdf:{
                InfoPDF:[]
            },
            redondeoRVAceptados: 0,
            redondeoRVAnulados: 0,
            loading: true,
            error:null,
        }
        this.verificarTurno = this.verificarTurno.bind(this)
        this.obtenerMovimientos=this.obtenerMovimientos.bind(this)
        this.addMovimientoCaja = this.addMovimientoCaja.bind(this)
        this.LimpiarPantalla = this.LimpiarPantalla.bind(this)
        this.ActivarMovimientos = this.ActivarMovimientos.bind(this)
        //Modal Apertura
        this.AperturarTurno = this.AperturarTurno.bind(this)
        this.handleOpenModal = this.handleOpenModal.bind(this);
        this.handleCloseModal = this.handleCloseModal.bind(this);
        this.handleClickNuevo = this.handleClickNuevo.bind(this);
        //Modal Cierre
        this.CerrarTurno = this.CerrarTurno.bind(this);
        this.handleOpenModalCierre = this.handleOpenModalCierre.bind(this);
        this.handleCloseModalCierre = this.handleCloseModalCierre.bind(this);
        this.handleClickNuevoCierre = this.handleClickNuevoCierre.bind(this);
        this.reiniciarParaApertura = this.reiniciarParaApertura.bind(this);
        //Usuarios
        //this.obtenerUsuarios = this.obtenerUsuarios.bind(this);
        this.confirmaSupervisor = this.confirmaSupervisor.bind(this);
        this.confirmaSupervisorMov = this.confirmaSupervisorMov.bind(this);
        //Cajas
        this.obtenerCajas = this.obtenerCajas.bind(this);
        //Montos
        this.getMontoFinalSistema = this.getMontoFinalSistema.bind(this)
        this.getMontosEntradasSalidas = this.getMontosEntradasSalidas.bind(this)
        //Pdf
        this.handleSavePDF = this.handleSavePDF.bind(this);
        this.TraerInfoPDF = this.TraerInfoPDF.bind(this);
        this.ToDay = this.ToDay.bind(this);
        //Confirmacion Supervisor para montos
        this.confirmacionSupervisor = this.confirmacionSupervisor.bind(this)
        // this.loadImage = this.loadImage.bind(this)
        //Numero a letras
        this.NumeroALetras = this.NumeroALetras.bind(this)
        this.Unidades = this.Unidades.bind(this)
        this.Decenas = this.Decenas.bind(this)
        this.Centenas = this.Centenas.bind(this)
    }

    componentDidMount = async() => {
        //si la sesión está iniciada traer su información. Enviar el IdTurnoCaja y verifico si la fecha fin esta null, si esta null quiere decir que no esta cerrado el turno y se debe montar todo el contenido
        await this.verificarTurno();
        
        //this.getMontoFinalSistema();
        
        //Tengo que verificar si hay una sesión, si hay debo obtener el IdTurno y mandarlo para ver si la fecha es null o no, si es null
        //Mando todo el turno y lo muestro para que se mantenga la informacion
        
        //Si no es null me retorna una confirmacion para aperturar nueva caja.

        //this.obtenerMovimientos()
    }
    
    // loadImage = async(url, tipoImagen) => {
    //     const response = await fetch('');
    //     const data = response
    //     return new Promise(resolve => {
    //       let img = new Image();
    //       img.onload = () => resolve(img);
    //       img.crossOrigin = "anonymous";
    //       // img.style.height = "40px";
    //       // img.style.width = "40px";
          
    //     //   console.log("getLogos ",data)
    //         img.src = `${process.env.REACT_APP_API_FACTURADOR_URL}/download/img/${this.state.Ruc}/${tipoImagen}`;
    //     });
    //   }

    AperturarTurno = async(e) =>{  //Otro Componente
        //Aqui va todo el modal con la información para aperturar una caja
        //e.preventDefault()
        
        try{
            const res = await fetch(`/api/cajas/aperturar/turno`,{
                method:'POST',
                body: JSON.stringify({
                    IdCaja: this.state.IdCaja,  
                    MontoInicial: this.state.MontoInicial,  
                    Observacion: this.state.ObservacionApertura         
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            const rpta = await res.json() //Es una promesa, se usa await para recibir el resultado de la funcion JSON
            // console.log(rpta[1][0]) //00 es el IdTurnoCaja y el 10 es ManejaArqueo (En base a esto se musestra el arqueo, se activa/Desactiva el ingreso monto final) y 20 es para saber si el supervisor aprueba o no los movimientos
            if (rpta[1][0] == 1) {
                this.setState({
                    ArqueoShow: false
                })
            }else {
                this.setState({
                    ArqueoShow: true
                })
            }

            // if (rpta[2][0] == 1) {
            //     this.setState({
            //         SupEnMov: false
            //     })
            // }else {
            //     this.setState({
            //         SupEnMov: true
            //     })
            // }

        }
        catch (err) {console.log(err)}
        await this.ActivarMovimientos()
        await this.handleCloseModal()
        window.location.replace('/AperturarTurnosMovcaja/'); //Para actualizar el arqueo
        
    }

    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show,
        })
    }

    verificarTurno = async() => {
        //Ver si la empresa tiene configurado el arqueo o no
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/verificar/Turno`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTur: data
            })
            if(data.Turno[0][0].length === 0){
               // console.log("Crear nuevo turno") //Redirigir a la apertura de turno
            } else {
               // console.log("VerificarTurno: ",data.Turno[0][0]) //Llenar la info en base al turno registrado, cambiar status a true y llenar todo en base al id del turno
                //Setear la info traida de la base de datos
                this.setState({
                    show: true,
                    tipoObtenerMovimientos: "verificarTurno",
                    IdCaja: data.Turno[0][0].IdCaja, 
                    // IdSupervisor: data.Turno[0][0].IdSupervisorTurno, 
                    MontoInicial: parseFloat(data.Turno[0][0].MontoInicial),
                    MontoFinalEfectivoSistema: parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema), 
                    MontoFinalEfectivoSistemaTemp:parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema),
                    //Revisar si es necesario traer los datos cada vez que se verifica el turno o solo al cierre
                    MontoFinalTarjetaMasterCardSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaMasterCardSistema),
                    MontoFinalTarjetaVisaSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaVisaSistema),
                    MontoFinalTarjetaAmericanSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaAmericanSistema),
                    MontoFinalOtraTarjetaSistema:parseFloat(data.Turno[0][0].MontoFinalOtraTarjetaSistema),
                    MontoFinalCreditoSistema:parseFloat(data.Turno[0][0].MontoFinalCreditoSistema),

                    Saldo:parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema)
                })
                //console.log("AAAAAAA",data.Turno[0])
                //Verificar con un if si lo que retorna es el turno entero o null para mostrar Aperturar o Cerrar
                // console.log(data.Turno[1][0].Estado)
                if (data.Turno[1][0].Estado == 1) {
                    this.setState({
                        ArqueoShow: false
                    })
                }else {
                    this.setState({
                        ArqueoShow: true
                    })
                }
                if (data.Turno[2][0].EstadoSupEnMov == 1) {
                    this.setState({
                        SupEnMov: true
                    })
                }else {
                    this.setState({
                        SupEnMov: false
                    })
                }
                this.obtenerMovimientos()
            }
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerMovimientos = async () =>{
        this.LimpiarPantalla();

        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/`);// ${this.state.IdTurno}El idTurno debe ser dinámico, se debe capturar el Idturno ni bien se crea una apertura - Puede ser enviado por props
            const data = await response.json();
            this.setState({
                data: data,
                cargaronMovimientos: true
                
            })
            console.log(data)
            await this.getMontosEntradasSalidas();
            
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getMontosEntradasSalidas = () => {
        let sumEntTemp=0;
        let sumSalTemp=0;
        this.state.data.movCajas.map((obj)=>{
            if (obj.Tipo == "Entrada"){
                sumEntTemp = sumEntTemp + obj.Monto
                
            } else if (obj.Tipo == "Salida") {
                sumSalTemp = sumSalTemp + obj.Monto
            }
        })
        //Aqui suma el doble - WARNING ¿Pasar a -Verificar turno-? - No se debe realizar la suma de monto inicial y montos entr y salds cada vez que se verifica
        if(this.state.tipoObtenerMovimientos == 'verificarTurno'){
            this.setState({
                MontoEntradas: sumEntTemp,
                MontoSalidas: sumSalTemp
            })
        }else {
            this.setState({
                MontoEntradas: sumEntTemp,
                MontoSalidas: sumSalTemp
            })
        }
        
        /*console.log('MF: ',this.state.MontoFinalTotal,' = ',
                    'MFES: ', this.state.MontoFinalEfectivoSistema ,' + ',
                    'MFTMC: ',this.state.MontoFinalTarjetaMasterCardSistema ,' + ',
                    'MFTV: ',this.state.MontoFinalTarjetaVisaSistema, ' + ',
                    'MFTA: ',this.state.MontoFinalTarjetaAmericanSistema, ' + ',
                    'MFOT: ',this.state.MontoFinalOtraTarjetaSistema, ' + ',
                    'MI: ',parseFloat(this.state.MontoInicial), ' + ',
                    'ME: ',this.state.MontoEntradas, ' - ',
                    'MS: ',this.state.MontoSalidas, ' - ',
                    'MVCFT: ',this.state.MontoVentasContadoTotalSistema
                    )*/
    }

    handleChangeMonto = (e) => {
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        //console.log("MFTS: ",this.state.MontoFinalEfectivoSistema,"MFTSTemp: ",this.state.MontoFinalEfectivoSistemaTemp)
    }

    handleChangeTipoMovimiento = (e)=>{
        //Revisar aca el monto de entradas y ambiarlo por el monto toal final sistema
        this.setState({
            TipoMovimiento: e.target.value
        })
        // console.log("TipoMovimiento: ",e.target.value)
    }

    confirmaSupervisorMov = async(e) => { //Debe mandar el Id del supervisor y la contraseña y en la base confirmar que está bien retornando un estado "coinciden" o "no coinciden"
    e.preventDefault()
//Supervisor del movimiento de caja (E/S)
    try {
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
            })
            .catch(err=>console.log(err))       
        }catch (err) {console.log(err)}
    }

    addMovimientoCaja = async(e) => {
        e.preventDefault()
        //Aqui se va agregar el movimiento en base al turno
        if(this.state.TipoMovimiento === "Entrada"){
            this.setState({
                MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema) + parseFloat(this.state.Monto),
                MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema) + parseFloat(this.state.Monto)
            })
            // console.log("Entrada: ",parseFloat(this.state.MontoFinalEfectivoSistema))
            try{
                const res = await fetch(`/api/cajas/addMov`,{
                    method:'POST',
                    body: JSON.stringify({
                        //IdTurno: this.state.IdTurno,
                        // IdSupervisor: this.state.IdSupervisorMov,
                        TipoMovimiento:this.state.TipoMovimiento,
                        Monto:this.state.Monto,
                        Saldo:parseFloat(this.state.MontoFinalEfectivoSistema) + parseFloat(this.state.Monto),
                        MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema) + parseFloat(this.state.Monto),
                        Observacion:this.state.Observacion           
                    }),
                    headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                    }
                })        
                //console.log(res.json())    
            }
            catch (err) {console.log(err)}
        }else{
            if(this.state.TipoMovimiento === "Salida"){
                this.setState({
                    MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto),
                    MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto)
                })
                // console.log("Salida: ",parseFloat(this.state.MontoFinalEfectivoSistema))
                try{
                    const res = await fetch(`/api/cajas/addMov`,{
                        method:'POST',
                        body: JSON.stringify({
                            //IdTurno: this.state.IdTurno,
                            // IdSupervisor: this.state.IdSupervisorMov,
                            TipoMovimiento:this.state.TipoMovimiento,
                            Monto:this.state.Monto,
                            Saldo:parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto),
                            MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema) - parseFloat(this.state.Monto),
                            Observacion:this.state.Observacion           
                        }),
                        headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                        }
                    })        
                    //console.log(res.json())    
                }
                catch (err) {console.log(err)}
            }else{
                this.setState({
                    MontoFinalEfectivoSistema: parseFloat(this.state.MontoFinalEfectivoSistema),
                    MontoFinalEfectivoSistemaTemp: parseFloat(this.state.MontoFinalEfectivoSistema)
                })
                // console.log("Nada: ",parseFloat(this.state.MontoFinalEfectivoSistema), " +- ", parseFloat(this.state.Monto))
            }
        }
        
        this.setState({
            tipoObtenerMovimientos: "addMovimiento",
            TipoMovimiento:'Seleccionar'
        })
        this.obtenerMovimientos();
    }

    confirmaSupervisor = async(e) => { //OTro Componente - Debe mandar el Id del supervisor y la contraseña y en la base confirmar que está bien retornando un estado "coinciden" o "no coinciden"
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
                    //console.log(data.IdUsuario)
                    this.setState({
                        IdSupervisorTurno: data.IdUsuario,
                        Confirmacion: data.respuesta
                    })
                })
                .catch(err=>console.log(err))  
            }
        catch (err) {console.log(err)}
    }

    

    obtenerCajas = async() => {
        // console.log("obtenercajas")
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/cajas/SinTurnos`);//El idSucursal debe ser dinámico, se debe capturar de algun lado ni bien se crea una apertura (sesión) - Puede ser enviado por props
            const data = await response.json();
            // console.log(data.Cajas.length)
            if(data.Cajas.length != 0){
                this.setState({
                    // loading: false,
                    dataC: data,
                    IdCaja: data.Cajas[0].IdCaja,
                    GuardarEnAperturarCaja: false
                })
            } else{
                return Notify("Registre una caja", "warning", 1500);
            }
            

        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    // obtenerUsuarios = async() => {
    //     this.setState({loading:true, error:null})
    //     try {
    //         const response = await fetch(`/api/cajas/users/${this.state.IdSucursal}`);//El idSucursal debe ser dinámico, se debe capturar de algun lado ni bien se crea una apertura (sesión) - Puede ser enviado por props
    //         const data = await response.json();
    //         this.setState({
    //             loading: false,
    //             dataU: data
    //         })
    //         console.log(data)
    //     }catch(error){
    //         this.setState({loading: false, error: error})
    //     }
    // }

    LimpiarPantalla = () => {
        this.setState({
            IdSupervisorMov: null, //Cambiar por el ID del supervisor que seleccione en el movimiento
            TipoMovimiento:'Entrada',
            Monto:0,
            MontoFinalEfectivoSistemaTemp:this.state.MontoFinalEfectivoSistema,
            Observacion:"",
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false
        });
    }

    getMontoFinalSistema = async(e) => {
        //Se debe traer el monto final.
        // this.setState({loading:true, error:null})
        // console.log('MFV 1 : ',this.state.MontoVentasEfectivoSistema, ' - ',)
        try {
            
            const response = await fetch(`/api/cajas/cierre/montosfinales/`);
            const data = await response.json();
            this.setState({
                // loading: false,
                dataM: data, //Se guardan los montos de los reg de venta
                redondeoRVAceptados: data[0][3][0].redondeoRVAceptados,
                redondeoRVAnulados: data[0][4][0].redondeoRVAnulados,
                // redondeoRVAceptados: data[0][2]
            })
            console.log("MontosFinales -> ",data[0][3][0].redondeoRVAceptados)

            data[0][2].map((obj) => {
                // console.log("objCred - ",obj);
                if(obj.TotalPorTipoPagoCredito == null && obj.TotalPorTipoPagoCreditoVales == null){ //Ambos vacios (no hay creditos)
                    this.setState({
                        MontoFinalCreditoSistema: 0
                    })
                } 
                else if(obj.TotalPorTipoPagoCredito != null && obj.TotalPorTipoPagoCreditoVales == null){ //Hay ventas credito en registro Ventas
                    this.setState({
                        MontoFinalCreditoSistema: parseFloat(obj.TotalPorTipoPagoCredito)
                    })
                } 
                else if(obj.TotalPorTipoPagoCredito == null && obj.TotalPorTipoPagoCreditoVales != null){ //Hay ventas credito en Vales
                    this.setState({
                        MontoFinalCreditoSistema: parseFloat(obj.TotalPorTipoPagoCreditoVales)
                    })
                }
                else { // Hay credito en RV y Vales; Se debe coger el obj.Total y meterlo a MontoFinalCreditoSistema}
                    this.setState({
                        MontoFinalCreditoSistema: parseFloat(obj.TOTAL)
                    })
                }
            })
            // console.log("MontoFinalCreditoSistema ----------> ",this.state.MontoFinalCreditoSistema)

            let posicion = -1;
            if(data[0][0].length == 0 && data[0][1].length == 0) //00 = RegistrosVentas; 01 = Vales
            {
                //console.log('aaaaaaaa')
                this.setState({
                    MontoFinalEfectivoSistema: this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalEfectivoSistemaTemp:this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalTarjetaMasterCardSistema:0,
                    MontoFinalTarjetaVisaSistema:0,
                    MontoFinalTarjetaAmericanSistema:0,
                    MontoFinalOtraTarjetaSistema:0,
                    MontoVentasEfectivoSistema:0,
                    MontoVentasContadoTotalSistema:0
                })
            }
            //Aca va si data00 es null se llena con la info de data 01 y visceversa. Revisar si es necesario el for o se cambia por el map
            else if(data[0][0].length != 0 && data[0][1].length == 0){ //Hay 00 y no hay 01
                // console.log("sin vales")
                data[0][0].map((obj) => {
                    // console.log(this.state.MontoFinalEfectivoSistema)
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasEfectivoSistema: this.state.MontoVentasEfectivoSistema + parseFloat(obj.TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 2){
                        this.setState({
                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 3){
                        this.setState({
                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 4){
                        this.setState({
                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 5){
                        this.setState({
                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago)
                        })
                    }
                    // console.log("2 ",this.state.MontoVentasContadoTotalSistema)
                })
                // this.setState({
                //     MontoVentasEfectivoSistema: data[0][0][0].TotalPorTipoPago,
                // })
                // console.log('MFV SV: ',this.state.MontoVentasEfectivoSistema, ' - ',data[0][0][0].TotalPorTipoPago)
            }else if(data[0][0].length == 0 && data[0][1].length != 0){
                data[0][1].map((obj) => {
                    // console.log(obj)
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasEfectivoSistema: this.state.MontoVentasEfectivoSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 2){
                        this.setState({
                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 3){
                        this.setState({
                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 4){
                        this.setState({
                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 5){
                        this.setState({
                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    // console.log("3 ",this.state.MontoVentasContadoTotalSistema)
                })
                // this.setState({
                //     MontoVentasEfectivoSistema: data[0][1][0].TotalPorTipoPagoVales,
                    
                // })
                // console.log('MFV SRV: ',this.state.MontoVentasEfectivoSistema, ' - ',data[0][1][0].TotalPorTipoPagoVales)
            }else{
                let interruptor,numb, numa;
                for (let k = 1; k<6; k++){
                    interruptor = 0;
                    numb = 0;
                    numa = 0;
                    for (let i = 0; i<data[0][0].length; i++){
                        for (let j = 0; j<data[0][1].length; j++){
                            //console.log(k, " -> ", data[0][0][i].IdTipoPago, " -> ", data[0][1][j].IdTipoPago);
                            if (k == data[0][0][i].IdTipoPago && k == data[0][1][j].IdTipoPago){
                                // console.log("Coincide -> ",data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                if(k == 1){
                                    this.setState({
                                        MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasEfectivoSistema: this.state.MontoVentasEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                    })
                                }
                                if(k == 2){
                                    this.setState({
                                        MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                    })
                                }
                                if(k == 3){
                                    this.setState({
                                        MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                    })
                                }
                                if(k == 4){
                                    this.setState({
                                        MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                    })
                                }
                                if(k == 5){
                                    this.setState({
                                        MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                    })
                                }
                                interruptor = 1;
                                // console.log("4 ",this.state.MontoVentasContadoTotalSistema)
                                break;
                            }else if (k == data[0][0][i].IdTipoPago && k != data[0][1][j].IdTipoPago) {
                                numb++
                                if (numb == data[0][1].length){
                                    // console.log("Solo coincide en A -> ",data[0][0][i].TotalPorTipoPago)
                                    if(k == 1){
                                        this.setState({
                                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasEfectivoSistema: this.state.MontoVentasEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
                                        })
                                    }
                                    if(k == 2){
                                        this.setState({
                                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
                                        })
                                    }
                                    if(k == 3){
                                        this.setState({
                                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
                                        })
                                    }
                                    if(k == 4){
                                        this.setState({
                                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
                                        })
                                    }
                                    if(k == 5){
                                        this.setState({
                                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
                                        })
                                    }
                                    interruptor = 1;
                                    // console.log("5 ",this.state.MontoVentasContadoTotalSistema)
                                    break;
                                }
                            }else if(k == data[0][1][j].IdTipoPago && k != data[0][0][i].IdTipoPago){
                                numa++;
                                if (numa == data[0][0].length){
                                    // console.log("Solo coincide en B -> ",data[0][1][j].TotalPorTipoPagoVales)
                                    if(k == 1){
                                        this.setState({
                                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasEfectivoSistema: this.state.MontoVentasEfectivoSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales)
                                        })
                                    }
                                    if(k == 2){
                                        this.setState({
                                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales) 
                                        })
                                    }
                                    if(k == 3){
                                        this.setState({
                                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales) 
                                        })
                                    }
                                    if(k == 4){
                                        this.setState({
                                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales) 
                                        })
                                    }
                                    if(k == 5){
                                        this.setState({
                                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales) 
                                        })
                                    }
                                    interruptor = 1; 
                                    // console.log("6 ",this.state.MontoVentasContadoTotalSistema)
                                    break;
                                   
                                }
                            }
                        }
                        if(interruptor == 1)
                            break;
                    }
                }
                // this.setState({
                //     MontoVentasEfectivoSistema: data[0][0][0].TotalPorTipoPago + data[0][1][0].TotalPorTipoPagoVales, //Error es que no siempre la posicion 010 es la de ventas efectivo ya que si no existe por defecto sera otra.
                    
                // })
                // console.log('MFV RV+V: ',this.state.MontoVentasEfectivoSistema, ' = ',data[0][0][0].TotalPorTipoPago, ' + ',data[0][1][0].TotalPorTipoPagoVales)
                
            }

            this.setState({
                MontoFinalTotal: (parseFloat(this.state.MontoFinalEfectivoSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaMasterCardSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaVisaSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaAmericanSistema) + 
                                  parseFloat(this.state.MontoFinalOtraTarjetaSistema) ),
                //MontoVentasEfectivoSistema: data[0][0][0].TotalPorTipoPago
            })

            //******************* si comento esto se soluciona el problema de la impresion, analizar el porque pasa esto (cuando no hay ventas) */
            
            // console.log('MF: ',this.state.MontoFinalTotal,' = ',
            //             'MFES: ', this.state.MontoFinalEfectivoSistema ,' + ',
            //             'MFTMC: ',this.state.MontoFinalTarjetaMasterCardSistema ,' + ',
            //             'MFTV: ',this.state.MontoFinalTarjetaVisaSistema, ' + ',
            //             'MFTA: ',this.state.MontoFinalTarjetaAmericanSistema, ' + ',
            //             'MFOT: ',this.state.MontoFinalOtraTarjetaSistema, ' + ',
            //             'MI: ',parseFloat(this.state.MontoInicial), ' + ',
            //             'ME: ',this.state.MontoEntradas, ' - ',
            //             'MS: ',this.state.MontoSalidas, ' - ',
            //             'MFVC: ', this.state.MontoVentasContadoTotalSistema
            //             )aaaaaaaaaaaaaaaaaa
            // this.handleSavePDF();
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    CerrarTurno = async(e) => {
        e.preventDefault();
        if(this.state.MontoFinalEfectivoFisico == 0 && this.state.ArqueoShow == false && this.state.MontoInicial != 0 ) {
            return Notify("El monto físico no puede ser cero, por favor ingresar al arqueo de caja e ingresar la cantidad solicitada","warning",4000)
        } else if (this.state.MontoFinalEfectivoFisico == 0 && this.state.ArqueoShow == true && this.state.MontoInicial != 0){
            return Notify("El monto físico no puede ser cero, por favor ingresar la cantidad solicitada","warning",3000)
        }
        let pdf = await this.handleSavePDF();
        try{
            const res = await fetch(`/api/cajas/cierre/turno`,{
                method:'PUT',
                body: JSON.stringify({
                    MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema, 
                    MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema, 
                    MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema, 
                    MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema, 
                    MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema, 

                    MontoFinalEfectivoFisico: this.state.MontoFinalEfectivoFisico, 
                    MontoFinalTarjetaMasterCardFisico: this.state.MontoFinalTarjetaMasterCardFisico, 
                    MontoFinalTarjetaVisaFisico: this.state.MontoFinalTarjetaVisaFisico, 
                    MontoFinalTarjetaAmericanFisico: this.state.MontoFinalTarjetaAmericanFisico, 
                    MontoFinalOtraTarjetaFisico: this.state.MontoFinalOtraTarjetaFisico,   
                    MontoFinalCreditoSistema: this.state.MontoFinalCreditoSistema,

                    billetes200: this.state.billetes200, 
                    billetes100: this.state.billetes100, 
                    billetes50: this.state.billetes50, 
                    billetes20: this.state.billetes20, 
                    billetes10: this.state.billetes10, 
                    monedas5: this.state.monedas5, 
                    monedas2: this.state.monedas2, 
                    monedas1: this.state.monedas1,     
                    monedas05: this.state.monedas05, 
                    monedas02: this.state.monedas02, 
                    monedas01: this.state.monedas01,     
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })          
        }
        catch (err) {console.log(err)}
        
        this.reiniciarParaApertura()
    }

    reiniciarParaApertura = () => { //Eliminar cuando se reconozca el id de la session y se cargue en base a eso
        this.setState({
            show:false, 
            modalIsOpen: false,
            modalIsOpenCierre:false,
            //IdUsuario:1,
            //Usuario:'',
            //IdSucursal:1,
            IdSupervisorTurno:'',       
            SupervisorTurno:'',
            Password:'',
            Confirmacion:false,
            IdPuntoVenta:1, 
            IdCaja:1,
            //IdTurno: '', 
            MontoInicial:0,
            MontoVentasEfectivoSistema:0,
            MontoFinalEfectivoSistema:0, 
            MontoFinalEfectivoSistemaTemp:0,
            MontoFinalTarjetaMasterCardSistema:0,
            MontoFinalTarjetaVisaSistema:0,
            MontoFinalTarjetaAmericanSistema:0,
            MontoFinalOtraTarjetaSistema:0,
            MontoVentasContadoTotalSistema:0,
            MontoFinalCreditoSistema:0,
            
            MontoFinalOtraTarjetaFisico:0,
            MontoFinalTarjetaMasterCardFisico:0,
            MontoFinalTarjetaVisaFisico:0,
            MontoFinalTarjetaAmericanFisico:0,
            MontoFinalTotal:0,
            MontoEntradas:0,
            MontoSalidas:0,
            dataC:{
                Cajas:[]
            },
            data: {
                movCajas:[]
            },
            ObservacionApertura:'',
            IdSupervisorMov:'', 
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false,
            TipoMovimiento:'Entrada',
            Monto:0,
            Observacion:'',
            loading: true,
            error:null,
            tipoObtenerMovimientos: "",
            Saldo:0,

            billetes200: 0, 
            billetes100: 0, 
            billetes50: 0, 
            billetes20: 0, 
            billetes10: 0, 
            monedas5: 0, 
            monedas2: 0, 
            monedas1: 0,     
            monedas05: 0, 
            monedas02: 0, 
            monedas01: 0,    
        })
        window.location.replace('/AperturarTurnosMovcaja/');
    }

    CalcularArqueo = (e) => {
        e.preventDefault();
        this.setState({
            MontoFinalEfectivoFisico:   ((parseInt(this.state.billetes200) * 200) + 
                                        (parseInt(this.state.billetes100) * 100) +
                                        (parseInt(this.state.billetes50) * 50) +
                                        (parseInt(this.state.billetes20) * 20) +
                                        (parseInt(this.state.billetes10) * 10) +
                                        (parseInt(this.state.monedas5) * 5) +
                                        (parseInt(this.state.monedas2) * 2) +
                                        (parseInt(this.state.monedas1) * 1) +
                                        (parseFloat(this.state.monedas05 * 0.5)) +
                                        (parseFloat(this.state.monedas02 * 0.2)) +
                                        (parseFloat(this.state.monedas01 * 0.1)))
        })
        Notify("Se ha calculado el arqueo","success",1500);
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

    handleClickNuevo = async()=>{
        //AQUIIIIIII
        try {
            const response = await fetch(`/api/cajas/user/validar`);
            const data = await response.json();
            console.log(data)
                this.setState({
                    modalIsOpen:true
                })
                this.obtenerCajas() 
        }catch(error){
            this.setState({loading: false, error: error})
            return Notify("No tienes permiso para aperturar caja. Revisar la configuración de tu rol","warning",2500)
        }
        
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
        // console.log(this.state.MontoVentasContadoTotalSistema)
        this.setState({
            MontoFinalEfectivoSistema: this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
            MontoFinalEfectivoSistemaTemp:this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
            MontoFinalTarjetaMasterCardSistema:0,
            MontoFinalTarjetaVisaSistema:0,
            MontoFinalTarjetaAmericanSistema:0,
            MontoFinalOtraTarjetaSistema:0,
            MontoVentasContadoTotalSistema:0,
            MontoFinalCreditoSistema:0,
            MontoVentasEfectivoSistema:0
        })

    }

    handleClickNuevoCierre = (e)=>{
        debugger
        this.setState({
            modalIsOpenCierre:true
        })
        //LLamar a la funcion traer montos
        this.getMontoFinalSistema();
        
    }

    handleChange = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        //console.log(e.target.value)
    }

    montoAperturaVacio = (e) => {
        if(this.state.MontoInicial == ''){
            this.setState({
                MontoInicial: 0
            })
            // return Notify("El monto inicial no puede esta vacío", "warning", 1500);
        }
    }

    montoEntradasVacio = (e) => {
        if(this.state.Monto == ''){
            this.setState({
                Monto: 0
            })
            return Notify("El monto del movimiento no puede esta vacío", "warning", 1500);
        }
    }

    handleChangeArqueo = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        //console.log(e.target.name, " - ", e.target.value)
    }

    TraerInfoPDF = async() => {
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/cierreTurno/InfoPDF/`);
            const data = await response.json();
            this.setState({
                // loading: false,
                dataPdf: data
            })
            console.log("Info de pdf --------- ",data[0][3][0]) //Posicion [1] = boletas, facturas, etc; Posicion [2] = vales; Se debe recorrer con un map.        
            debugger
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    ToDay = () => {
        let today = new Date();
        let hoy = ''
        //Día
        if((today.getDate()) < 10){
            hoy = hoy.concat('0',(today.getDate()))
        } else{
            hoy = hoy.concat(today.getDate())
        }
        //Mes
        if((today.getMonth()+1) < 10){
            hoy = hoy.concat('/0',(today.getMonth()+1))
        } else{
            hoy = hoy.concat('/',(today.getMonth()+1))
        }

        hoy = hoy.concat('/',today.getFullYear(),' ')

        //Hora
        if((today.getHours()) < 10){
            hoy = hoy.concat('0',(today.getHours()))
        } else{
            hoy = hoy.concat(today.getHours())
        }
        //Minuto
        if((today.getMinutes()) < 10){
            hoy = hoy.concat(':0',(today.getMinutes()))
        } else{
            hoy = hoy.concat(':',(today.getMinutes()))
        }
        //console.log(hoy)
        return hoy;
    }
    Unidades(num){
 
        switch(num)
        {
          case 1: return "UN";
          case 2: return "DOS";
          case 3: return "TRES";
          case 4: return "CUATRO";
          case 5: return "CINCO";
          case 6: return "SEIS";
          case 7: return "SIETE";
          case 8: return "OCHO";
          case 9: return "NUEVE";
        }
       
        return "";
      }
       
       Decenas(num){
       
        var decena = Math.floor(num/10);
        var unidad = num - (decena * 10);
       
        switch(decena)
        {
          case 1:
            switch(unidad)
            {
              case 0: return "DIEZ";
              case 1: return "ONCE";
              case 2: return "DOCE";
              case 3: return "TRECE";
              case 4: return "CATORCE";
              case 5: return "QUINCE";
              default: return "DIECI" + this.Unidades(unidad);
            }
          case 2:
            switch(unidad)
            {
              case 0: return "VEINTE";
              default: return "VEINTI" + this.Unidades(unidad);
            }
          case 3: return this.DecenasY("TREINTA", unidad);
          case 4: return this.DecenasY("CUARENTA", unidad);
          case 5: return this.DecenasY("CINCUENTA", unidad);
          case 6: return this.DecenasY("SESENTA", unidad);
          case 7: return this.DecenasY("SETENTA", unidad);
          case 8: return this.DecenasY("OCHENTA", unidad);
          case 9: return this.DecenasY("NOVENTA", unidad);
          case 0: return this.Unidades(unidad);
        }
      }//Unidades()
       
       DecenasY(strSin, numUnidades){
        if (numUnidades > 0)
          return strSin + " Y " + this.Unidades(numUnidades)
       
        return strSin;
      }//DecenasY()
       
       Centenas(num){
       
        var centenas = Math.floor(num / 100);
        var decenas = num - (centenas * 100);
       
        switch(centenas)
        {
          case 1:
            if (decenas > 0)
              return "CIENTO " + this.Decenas(decenas);
            return "CIEN";
          case 2: return "DOSCIENTOS " + this.Decenas(decenas);
          case 3: return "TRESCIENTOS " + this.Decenas(decenas);
          case 4: return "CUATROCIENTOS " + this.Decenas(decenas);
          case 5: return "QUINIENTOS " + this.Decenas(decenas);
          case 6: return "SEISCIENTOS " + this.Decenas(decenas);
          case 7: return "SETECIENTOS " + this.Decenas(decenas);
          case 8: return "OCHOCIENTOS " + this.Decenas(decenas);
          case 9: return "NOVECIENTOS " + this.Decenas(decenas);
        }
       
        return this.Decenas(decenas);
      }//Centenas()
       
       Seccion(num, divisor, strSingular, strPlural){
        var cientos = Math.floor(num / divisor)
        var resto = num - (cientos * divisor)
       
        var letras = "";
       
        if (cientos > 0)
          if (cientos > 1)
            letras = this.Centenas(cientos) + " " + strPlural;
          else
            letras = strSingular;
       
        if (resto > 0)
          letras += "";
       
        return letras;
      }//Seccion()
       
       Miles(num){
        var divisor = 1000;
        var cientos = Math.floor(num / divisor)
        var resto = num - (cientos * divisor)
       
        var strMiles = this.Seccion(num, divisor, "MIL", "MIL");
        var strCentenas = this.Centenas(resto);
       
        if(strMiles == "")
          return strCentenas;
       
        return strMiles + " " + strCentenas;
       
        //return Seccion(num, divisor, "UN MIL", "MIL") + " " + Centenas(resto);
      }//Miles()
       
       Millones(num){
        var divisor = 1000000;
        var cientos = Math.floor(num / divisor)
        var resto = num - (cientos * divisor)
       
        var strMillones = this.Seccion(num, divisor, "UN MILLON", "MILLONES");
        var strMiles = this.Miles(resto);
       
        if(strMillones == "")
          return strMiles;
       
        return strMillones + " " + strMiles;
       
        //return Seccion(num, divisor, "UN MILLON", "MILLONES") + " " + Miles(resto);
      }//Millones()
       
       NumeroALetras(num,centavos){
        var data = {
          numero: num,
          enteros: Math.floor(num),
          centavos: (((Math.round(num * 100)) - (Math.floor(num) * 100))),
          letrasCentavos: "",
        };
        //Revisar en caso no salgan los soles  centimos correctamente: https://www.lawebdelprogramador.com/codigo/JavaScript/5192-Conversor-de-numeros-a-letras.html
        if(centavos == undefined || centavos==false) {
            data.letrasMonedaPlural="SOLES";
            data.letrasMonedaSingular="SOL";
        }else{
            data.letrasMonedaPlural="CENTIMOS";
            data.letrasMonedaSingular="CENTIMO";
        }
       
        if (data.centavos > 0)
          data.letrasCentavos = "CON " + this.NumeroALetras(data.centavos,true);
       
        if(data.enteros == 0)
          return "CERO " + data.letrasMonedaPlural + " " + data.letrasCentavos;
        if (data.enteros == 1)
          return this.Millones(data.enteros) + " " + data.letrasMonedaSingular + " " + data.letrasCentavos;
        else
          return this.Millones(data.enteros) + " " + data.letrasMonedaPlural + " " + data.letrasCentavos;
      }//NumeroALetras()

    handleSavePDF = async() => {

        await this.TraerInfoPDF();
        /* Info Tamaño Ticket */
        const mmPageSize = [80, 3276];
        const ptPageSize = mmPageSize.map(coord => coord * 2.83465);

        var doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: ptPageSize
        });

        let nombreArchivo = `${this.ToDay()}` + "-" + `${this.state.dataPdf[0][0][0].NombreCaja}`; //Nombre del archivo (fecha + nombre caja)
        debugger

        const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth =  doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        
        const logoP = loadLogoByRUC(this.state.dataPdf[0][0][0].Ruc,'logo');
        const logo = await logoP;
        doc.addImage(logo, "JPEG", 9, 5,  60, 18);

        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, 25, 76, 25);

        const ComprobanteStyle = new Style(10, "bold", 1.3, 'center');
        const ComprobanteSection = new Section(
            doc,
            3,
            26,
            ComprobanteStyle,
            74,
            null,
            1
        );
    
        // const ComprobanteSection endY new Section(
        //     doc,
        //     29,
        //     ComprobanteSection.endY + 4,
        //     ComprobanteStyle,
        //     ComprobanteSection.width
        // );
        
        ComprobanteSection.write(["CIERRE DE CAJA".toUpperCase(),`${this.state.dataPdf[0][0][0].NombreCaja}`.toUpperCase()]); //mostrar dos string en el mismo write
        ComprobanteSection.drawBorder(false,true);


        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, ComprobanteSection.endY + 2.5, 76, ComprobanteSection.endY + 2.5);

         /** Empresa Info**/

        const EmpresaTittleStyle = new Style(9, "normal", 1);
        const EmpresaTittleSection = new Section(
            doc,
            4,
            ComprobanteSection.endY + 3.2,
            EmpresaTittleStyle,
            ComprobanteSection.width
        );

        EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].Ruc}`);
        EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].RazonSocial}`.toUpperCase());
        
        const EmpresaDataStyle = new Style(7, "normal", 1);
        const EmpresaDataSection = new Section(
          doc,
          EmpresaTittleSection.x,
          EmpresaTittleSection.endY + 3.2,
          EmpresaDataStyle,
          EmpresaTittleSection.width
        );
        EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Direccion}`.toUpperCase());
        EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Nombre}`.toUpperCase());

        const usuarioStyle = new Style(8, "normal", 1);
        const usuarioSection = new Section(
          doc,
          EmpresaDataSection.x,
          EmpresaDataSection.endY + 4,
          usuarioStyle,
          EmpresaDataSection.width
        );
       
        usuarioSection.write(`FECHA DE EMISIÓN: ${this.ToDay()}`);
        usuarioSection.write(`USUARIO: ${this.state.dataPdf[0][0][0].Usuario}`);
        usuarioSection.write(`EMPLEADO: ${this.state.dataPdf[0][0][0].nomEmpleado}`);
        usuarioSection.write(` `);

        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, usuarioSection.endY, 76, usuarioSection.endY); supervisor

        const MontosStyle = new Style(10, "bold", 1.3, 'center');
        const MontosSection = new Section(
            doc,
            3,
            usuarioSection.endY + 2,
            MontosStyle,
            pageWidth - 6,
            null,
            1
        );

        MontosSection.write(`            TIPO                             MONTO`);
        MontosSection.drawBorder(false,true);
        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, MontosSection.endY, 76, MontosSection.endY);

        const TipoMontoNumberStyle = new Style(9, "normal", 1, 'right');
        const TipoMontoNumberSection = new Section(
            doc,
            4,
            MontosSection.endY + 4,
            TipoMontoNumberStyle,
            MontosSection.width
        );

        const TipoMontoTextoStyle = new Style(9, "normal", 1, 'left');
        const TipoMontoTextoSection = new Section(
            doc,
            4,
            MontosSection.endY + 4,
            TipoMontoTextoStyle,
            MontosSection.width
        );
        // console.log(this.state.MontoVentasEfectivoSistema)
        let TOTAL = parseFloat(this.state.MontoVentasContadoTotalSistema) + parseFloat(this.state.MontoFinalCreditoSistema)
        TipoMontoTextoSection.write(`${this.state.MontoVentasEfectivoSistema != 0 ? "Ventas Efectivo            "+this.state.dataPdf[0][0][0].Simbolo : ''}`); //Ventas Efectivo -> Contienen TODAS las ventas realizadas (Incluyendo las anuladas) para levar el contro TOTAL de ventas realizadas (indiferente de si se anularon o no)           ${this.state.dataPdf[0][0][0].Simbolo}
        TipoMontoNumberSection.write(`${this.state.MontoVentasEfectivoSistema != 0 ? (this.state.MontoVentasEfectivoSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}) : ''}`);
        
        TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaMasterCardSistema != 0 ? "T. MasterCard              "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaMasterCardSistema != 0 ? (this.state.MontoFinalTarjetaMasterCardSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);
        
        TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaVisaSistema != 0 ? "T. Visa                          "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaVisaSistema != 0 ? (this.state.MontoFinalTarjetaVisaSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);
        
        TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaAmericanSistema != 0 ? "T. American                  "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaAmericanSistema != 0 ? (this.state.MontoFinalTarjetaAmericanSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        TipoMontoTextoSection.write(`${this.state.MontoFinalOtraTarjetaSistema != 0 ? "Otra Tarjeta                  "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoFinalOtraTarjetaSistema != 0 ? (this.state.MontoFinalOtraTarjetaSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        TipoMontoTextoSection.write(` `); 
        TipoMontoNumberSection.write(` `); 

        TipoMontoTextoSection.write(`${this.state.MontoVentasContadoTotalSistema != 0 ? "Ventas Contado           "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoVentasContadoTotalSistema != 0 ? (this.state.MontoVentasContadoTotalSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        TipoMontoTextoSection.write(`${this.state.MontoFinalCreditoSistema != 0 ? "Ventas Crédito             "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${this.state.MontoFinalCreditoSistema != 0 ? (this.state.MontoFinalCreditoSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        TipoMontoTextoSection.write(` `); 
        TipoMontoNumberSection.write(` `); 

        TipoMontoTextoSection.write(`${TOTAL != 0 ? "TOTAL VENTAS          "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        TipoMontoNumberSection.write(`${TOTAL != 0 ? (TOTAL).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        // TipoMontoNumberSection.write(`Son          ${this.state.dataPdf[0][0][0].Simbolo} ${this.numeroALetras(TOTAL)}`); 

        const TotalStyle = new Style(8, "normal", 1);
        const TotalSection = new Section(
            doc,
            4,
            TipoMontoNumberSection.endY + 1,
            TotalStyle,
            TipoMontoNumberSection.width
        );

        //TotalSection.write(`T. CONTADO                           ${(this.state.MontoFinalTotal).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}`);
       
        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, TotalSection.endY, 76, TotalSection.endY);

        TotalSection.write(`${TOTAL != 0 ? "SON "+this.NumeroALetras(TOTAL):'No se realizaron Ventas'}`); 

        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, TotalSection.endY, 76, TotalSection.endY);

        const EfectivoEnCajaStyle = new Style(10, "bold", 1,'center');
        const EfectivoEnCajaSection = new Section(
            doc,
            3,
            TotalSection.endY + 4,
            EfectivoEnCajaStyle,
            pageWidth - 6,
            null,
            1
        );

        EfectivoEnCajaSection.write("MONTO EN CAJA");
        EfectivoEnCajaSection.drawBorder(false,true);
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, EfectivoEnCajaSection.endY, 76, EfectivoEnCajaSection.endY);

        const DatosTextoStyle = new Style(9, "normal", 1, "left");
        const DatosTextoSection = new Section(
            doc,
            4,
            EfectivoEnCajaSection.endY + 4,
            DatosTextoStyle,
            EfectivoEnCajaSection.width
        );

        const DatosNumberStyle = new Style(9, "normal", 1, "right");
        const DatosNumberSection = new Section(
            doc,
            4,
            EfectivoEnCajaSection.endY + 4,
            DatosNumberStyle,
            EfectivoEnCajaSection.width
        );

        DatosTextoSection.write(`${this.state.MontoInicial != 0 ? "Monto Inicial                 "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DatosNumberSection.write(`${this.state.MontoInicial != 0 ? (this.state.MontoInicial).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);
        
        DatosTextoSection.write(`${this.state.MontoEntradas != 0 ? "Entradas                       "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DatosNumberSection.write(`${this.state.MontoEntradas != 0 ? (this.state.MontoEntradas).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        DatosTextoSection.write(`${this.state.MontoSalidas != 0 ? "Salidas                          "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DatosNumberSection.write(`${this.state.MontoSalidas != 0 ? (this.state.MontoSalidas).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`); //Contiene los movimientos de salida (Incluyen las anulaciones ya que se registran como movimientos de salida)

    
        //DatosTextoSection.write(`Efectivo                              ${this.state.dataPdf[0][0][0].Simbolo}${(this.state.MontoFinalEfectivoSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}`);
        //DatosNumberSection.write(`Efectivo                              ${this.state.dataPdf[0][0][0].Simbolo}${(this.state.MontoFinalEfectivoSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}`);
        
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, DatosSection.endY, 76, DatosSection.endY);
        DatosTextoSection.write(` `);
        DatosNumberSection.write(` `);

        DatosTextoSection.write(`${this.state.MontoFinalEfectivoSistema != 0 ? "EFECTIVO EN CAJA   "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DatosNumberSection.write(`${this.state.MontoFinalEfectivoSistema != 0 ? (this.state.MontoFinalEfectivoSistema).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`); //Ventas efectivo + monto inicial - monto salidas

        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, DatosNumberSection.endY, 76, DatosNumberSection.endY);

        const MFisicoTitleStyle = new Style(10, "bold", 1,'center');
        const MFisicoTitleSection = new Section(
            doc,
            3,
            DatosNumberSection.endY + 4,
            MFisicoTitleStyle,
            pageWidth - 6,
            null,
            1
        );

        MFisicoTitleSection.write("   FISICO CAJA");
        MFisicoTitleSection.drawBorder(false,true);
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, MFisicoTitleSection.endY, 76, MFisicoTitleSection.endY);

        const MFisicoTextoStyle = new Style(9, "normal", 1,"left");
        const MFisicoTextoSection = new Section(
            doc,
            4,
            MFisicoTitleSection.endY + 4,
            MFisicoTextoStyle,
            MFisicoTitleSection.width
        );

        const MFisicoNumberStyle = new Style(9, "normal", 1,"right");
        const MFisicoNumberSection = new Section(
            doc,
            4,
            MFisicoTitleSection.endY + 4,
            MFisicoNumberStyle,
            MFisicoTitleSection.width
        );

        let MontoTotalFisico =  parseFloat(this.state.MontoFinalEfectivoFisico) + 
                                parseFloat(this.state.MontoFinalTarjetaMasterCardFisico) + 
                                parseFloat(this.state.MontoFinalTarjetaVisaFisico) +
                                parseFloat(this.state.MontoFinalTarjetaAmericanFisico) + 
                                parseFloat(this.state.MontoFinalOtraTarjetaFisico)

        let MontoTotalSistema =  parseFloat(this.state.MontoFinalEfectivoSistema) + 
                                parseFloat(this.state.MontoFinalTarjetaMasterCardSistema) + 
                                parseFloat(this.state.MontoFinalTarjetaVisaSistema) +
                                parseFloat(this.state.MontoFinalTarjetaAmericanSistema) + 
                                parseFloat(this.state.MontoFinalOtraTarjetaSistema)

        
        MFisicoTextoSection.write(`${this.state.MontoFinalEfectivoFisico != 0 ? "Arqueo(Efec.EnCaja)  "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        MFisicoNumberSection.write(`${this.state.MontoFinalEfectivoFisico != 0 ? (parseFloat(this.state.MontoFinalEfectivoFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaMasterCardFisico != 0 ? "T. Mastercard              "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaMasterCardFisico != 0 ? (parseFloat(this.state.MontoFinalTarjetaMasterCardFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaVisaFisico != 0 ? "T. Visa                         "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaVisaFisico != 0 ? (parseFloat(this.state.MontoFinalTarjetaVisaFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaAmericanFisico != 0 ? "T. American                 "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaAmericanFisico != 0 ? (parseFloat(this.state.MontoFinalTarjetaAmericanFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        MFisicoTextoSection.write(`${this.state.MontoFinalOtraTarjetaFisico != 0 ? "Otra Tarjeta                 "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        MFisicoNumberSection.write(`${this.state.MontoFinalOtraTarjetaFisico != 0 ? (parseFloat(this.state.MontoFinalOtraTarjetaFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);


        // MFisicoTextoSection.write(` `); 
        // MFisicoNumberSection.write(` `); 

        
        // MFisicoTextoSection.write(`${MontoTotalFisico != 0 ? "MONTO TOTAL          "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        // MFisicoNumberSection.write(`${MontoTotalFisico != 0 ? (parseFloat(MontoTotalFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        // doc.setDrawColor(0, 0, 0); MontoFinalEfectivoFisico
        // doc.line(4, MFisicoNumberSection.endY, 76, MFisicoNumberSection.endY);

        const DiferenciaTitleStyle = new Style(10, "bold", 1,'center');
        const DiferenciaTitleSection = new Section(
            doc,
            3,
            MFisicoNumberSection.endY + 4,
            DiferenciaTitleStyle,
            pageWidth - 6,
            null,
            1
        );

        DiferenciaTitleSection.write("     DIFERENCIA ");
        DiferenciaTitleSection.write("SISTEMA - FISICO");
        DiferenciaTitleSection.drawBorder(false,true);
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, DiferenciaTitleSection.endY, 76, DiferenciaTitleSection.endY);

        const DiferenciaTextoStyle = new Style(9, "normal", 1,"left");
        const DiferenciaTextoSection = new Section(
            doc,
            4,
            DiferenciaTitleSection.endY + 4,
            DiferenciaTextoStyle,
            DiferenciaTitleSection.width
        );
        const DiferenciaNumberStyle = new Style(9, "normal", 1,"right");
        const DiferenciaNumberSection = new Section(
            doc,
            4,
            DiferenciaTitleSection.endY + 4,
            DiferenciaNumberStyle,
            DiferenciaTitleSection.width
        );
        

        DiferenciaTextoSection.write(`${MontoTotalSistema != 0 ? "M. TOTAL SISTEMA  "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${MontoTotalSistema != 0 ? (parseFloat(MontoTotalSistema)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);


        DiferenciaTextoSection.write(`${MontoTotalFisico != 0 ? "M. TOTAL FISICO     "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${MontoTotalFisico != 0 ? (parseFloat(MontoTotalFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);


        DiferenciaTextoSection.write(`${(this.state.MontoFinalEfectivoSistema - this.state.MontoFinalEfectivoFisico) != 0 ? "Efectivo                      "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${(this.state.MontoFinalEfectivoSistema - this.state.MontoFinalEfectivoFisico) != 0 ? (this.state.MontoFinalEfectivoSistema - this.state.MontoFinalEfectivoFisico).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico) != 0 ? "T. Mastercard             "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico) != 0 ? (this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico) != 0 ? "T. Visa                        "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico) != 0 ? (this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico) != 0 ? "T. American                "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico) != 0 ? (this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        DiferenciaTextoSection.write(`${(this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico) != 0 ? "Otra Tarjeta                "+this.state.dataPdf[0][0][0].Simbolo:''}`);
        DiferenciaNumberSection.write(`${(this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico) != 0 ? (this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2}):''}`);

        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, DiferenciaNumberSection.endY, 76, DiferenciaNumberSection.endY);

        const RedondeoTitleStyle = new Style(10, "bold", 1,'center');
        const RedondeoTitleSection = new Section(
            doc,
            3,
            DiferenciaTextoSection.endY + 4,
            RedondeoTitleStyle,
            pageWidth - 6,
            null,
            1
        );

        RedondeoTitleSection.write("REDONDEOS DEL TURNO");
        RedondeoTitleSection.drawBorder(false,true);

        const RedondeoTextoStyle = new Style(9, "normal", 1,"left");
        const RedondeoTextoSection = new Section(
            doc,
            4,
            RedondeoTitleSection.endY + 4,
            RedondeoTextoStyle,
            RedondeoTitleSection.width
        );
            // console.log("Redondeo RV Anulados: ",this.state.dataPdf[0][4][0].redondeoRVAnulados)
            // debugger
        RedondeoTextoSection.write(`Redondeo Comprobante Aceptados: ${this.state.dataPdf[0][3][0].redondeoRVAceptados.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}`);
        RedondeoTextoSection.write(`Redondeo Comprobante Anulados:  ${this.state.dataPdf[0][4][0].redondeoRVAnulados.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}`);


        const CorrelativosTitleStyle = new Style(10, "bold", 1,'center');
        const CorrelativosTitleSection = new Section(
            doc,
            3,
            RedondeoTextoSection.endY + 4,
            CorrelativosTitleStyle,
            pageWidth - 6,
            null,
            1
        );

        CorrelativosTitleSection.write("COMPROBANTES EMITIDOS");
        CorrelativosTitleSection.drawBorder(false,true);
        
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, CorrelativosTitleSection.endY, 76, CorrelativosTitleSection.endY);

        const CorrelativosStyle = new Style(9, "normal", 1);
        const CorrelativosSection = new Section(
            doc,
            4,
            CorrelativosTitleSection.endY + 4,
            CorrelativosStyle,
            CorrelativosTitleSection.width
        );

        if(this.state.dataPdf[0][1].length != 0){
            this.state.dataPdf[0][1].map((obj) => {
              CorrelativosSection.write(`${obj.Descripcion}`);
              CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`);
            })
        }
        if(this.state.dataPdf[0][2].length != 0){
            this.state.dataPdf[0][2].map((obj) => {
                CorrelativosSection.write(`${obj.Descripcion}`);
                CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`);
              })
            }


        // const TotalEfectivo2Style = new Style(9, "normal", 1);
        // const TotalEfectivo2Section = new Section(
        //     doc,
        //     4,
        //     TotalEfectivoSection.endY + 6,
        //     TotalEfectivo2Style,
        //     TotalEfectivoSection.width
        // );
        // TotalEfectivo2Section.write(`Firma`);
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, TotalEfectivo2Section.endY + 4, 76, TotalEfectivo2Section.endY + 4)
        // doc.line(4, TotalEfectivo2Section.endY + 4.1, 76, TotalEfectivo2Section.endY + 4.1)
        

        //Guardar el pdf
        doc.autoPrint(); //Imprimir
        window.open(doc.output("bloburl"), "_blank");

        doc.save(nombreArchivo+".pdf");
    }
    confirmacionSupervisor = () =>{
        //console.log("funcion ",this.state.SupEnMov)
        // if(this.state.SupEnMov == 1)
            return (<React.Fragment>
                <div className="almacenForm">
                    <div className="almacenDiv">     
                        <div className="input__Almacen">           
                            <b className="ml-1">Sup.</b>
                            <input type="text" className="input__linea col-4" name="SupervisorMov" value={this.state.SupervisorMov} placeholder="Usuario" onChange={this.handleChange}></input>
                            <b className="ml-1">Contra.</b>
                            <input type="password" className="input__linea col-4 " name="PasswordMov" value={this.state.PasswordMov} placeholder="Contraseña" onChange={this.handleChange}></input>
                            <BotonCheck
                                onClick={this.confirmaSupervisorMov}
                            />
                            {/* <button className="btn btn-outline-primary fa fa-check-square" onClick={this.confirmaSupervisorMov}></button> Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar */}
                        </div>
                    </div>
                </div>
            </React.Fragment>)
        // else {
            //Acá debe ir el que hacer cuando la empresa configura que el vendedor no puede realizar un movimiento sin la aprobacion del supervisor 
            
            // this.state.ConfirmacionMov = true;
            // return (
            //     <label className="col-12">No hay confirmación </label>
            // )
        // }
    }

    openModalConfirmarSupervisor = () => {
        this.setState({
            modalIsOpenConfirmarSupervisor:true
        })
    }

    handleCloseModalConfirmarSupervisor = () => {
        this.setState({
            modalIsOpenConfirmarSupervisor:false, 
            // Confirmacion:false
        })
    }

    getBotonTipoComprobante = (tipoMovimiento,NombreDocSunat) => {
        /********LOS BOTONES DE BOLETA Y FACTURA SE MUESTRAN NORMAL**** */
        if (tipoMovimiento=="Entrada") {
            return(
                <React.Fragment>
                    <button
                        type="button"
                        className={
                            this.state.TipoMovimiento === tipoMovimiento
                            ? "preventa__tipo--comprobante--item--active"
                            : "preventa__tipo--comprobante--item"
                            }
                        name="TipoMovimiento" 
                        onClick={this.handleChangeTipoMovimiento} 
                        value="Entrada"
                        // value={this.state.MovimientosCaja}
                        // onClick={()=>this.handleTipoComprobante(IdTipoDocumentoSunat)}
                    >
                    {NombreDocSunat}
                    </button>
                </React.Fragment>
            )
        } else {
            return(
            /******PARA EL BOTON FACTURA, SI NO ES RUSS LO MUESTRA, SINO NO MUESTRA NADA**** */
            <React.Fragment>
                <button
                    type="button"
                    className={
                        this.state.TipoMovimiento === tipoMovimiento
                        ? "preventa__tipo--comprobante--item--active"
                        : "preventa__tipo--comprobante--item"
                        }
                    name="TipoMovimiento" 
                    onClick={this.handleChangeTipoMovimiento} 
                    value="Salida"
                        // value={this.state.MovimientosCaja}
                        // onClick={()=>this.handleTipoComprobante(IdTipoDocumentoSunat)}
                >
                {NombreDocSunat}
                </button>
            </React.Fragment>
            )
        }
}

    render(){
        if(this.state.loading === true){
            return <PageLoading/>;
        }
        else{
            
            return(
                <React.Fragment>
                { this.state.show && <div className="preventa__container">
                    <div className="preventaaaa">
                    <div className="encabezado">
                        <div className="preventa__tipo--comprobante">
                            {/* <select required className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.handleChangeTipoMovimiento} value={this.state.TipoMovimiento} aria-haspopup="true" aria-expanded="false" > */}
                            { this.getBotonTipoComprobante("Entrada","Entrada") }
                            { this.getBotonTipoComprobante("Salida","Salida") }
                                {/* <option value="Entrada" >Entrada</option>
                                <option value="Salida" >Salida</option> */}
                            {/* </select> */}
                            <BotonCerrarCajaLetras className="ml-2 mt-1" onClick={this.handleClickNuevoCierre} title="Cerrar Caja"/>
                        </div>
                        <div className="preventa__tipo--comprobante">
                                    <MovimientosCaja 
                                        handleCloseModalConfirmarSupervisor = {this.handleCloseModalConfirmarSupervisor}
                                        openModalConfirmarSupervisor = {this.openModalConfirmarSupervisor}
                                        handleClickNuevo = {this.handleClickNuevo}
                                        state = {this.state} 
                                        addMovimientoCaja = {this.addMovimientoCaja}
                                        confirmaSupervisorMov = {this.confirmaSupervisorMov}
                                        handleChange = {this.handleChange}
                                        handleChangeTipoMovimiento = {this.handleChangeTipoMovimiento}
                                        handleChangeMonto = {this.handleChangeMonto}
                                        handleChangeArqueo = {this.handleChangeArqueo}
                                        modalIsOpenCierre = {this.modalIsOpenCierre}
                                        handleClickNuevoCierre = {this.handleClickNuevoCierre}
                                        handleCloseModalCierre = {this.handleCloseModalCierre}
                                        CerrarTurno = {this.CerrarTurno}
                                        CalcularArqueo = {this.CalcularArqueo}
                                        confirmacionSupervisor = {this.confirmacionSupervisor}
                                        montoEntradasVacio = {this.montoEntradasVacio}
                                    />
                    
                        </div>
                        </div></div></div>
                    }
                                {/* div para el espaciado entre "Caja" y la seccion de "Lista de movimientos"  */}
                                    { !this.state.show && <div className="preventa__container"><div className="preventaaaa">
                                        <BotonLetrasVerdeOscuro className="mt-2" onClick={this.handleClickNuevo}>Aperturar</BotonLetrasVerdeOscuro></div> </div>}
                                        <Modal
                                            isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} title="APERTURAR CAJA"
                                        >
                                            {/* Aqui se manda el componente "AperturarCaja" por turno */}
                                            <TurnoApertura 
                                                state={this.state}
                                                handleChange = {this.handleChange}
                                                AperturarTurno = {this.AperturarTurno}
                                                obtenerUsuarios = {this.obtenerUsuarios}
                                                confirmaSupervisor = {this.confirmaSupervisor}
                                                montoAperturaVacio = {this.montoAperturaVacio}
                                            />
                                        </Modal>
                                        {/* cambiar el onclick del boton de la linea anterior por "AperturarCerrarTurno" Se supone que si esta aperturado, el boton que se debe mostrar debe ser cerrar y visceversa */}
                                   
                                    {/* "Lista de Movimientos" con "Movimientos de Caja" */}
                                    
                                
                </React.Fragment>
            )
        }
    }
}

// class ConfirmacionSupervisor extends React.Component{
//     render(){
//         if(this.props.state.SupEnMov == 1)
//             return (<React.Fragment>
//                 <div className="almacenForm">
//                     <div className="almacenDiv">                 
//                         <b className="">Supervisor </b>
//                         <div className="input__Almacen">
//                             <input type="text" className="input__linea" name="SupervisorMov" value={this.props.state.SupervisorMov} placeholder="Usuario" onChange={this.props.handleChange}></input>
//                         </div>
//                     </div> 
//                     <div className="almacenDiv">  
//                         <b className="">Contraseña: </b>
//                         <div className="input__Almacen">
//                             <input type="password" className="input__linea " name="PasswordMov" value={this.props.state.PasswordMov} placeholder="Contraseña" onChange={this.props.handleChange}></input>
                            
//                             <button className="btn btn-outline-primary fa fa-check-square" onClick={this.props.confirmaSupervisorMov}></button> {/* Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar */}
//                         </div>
//                     </div>
//                 </div>
//             </React.Fragment>)
//         else {
//             //Acá debe ir el que hacer cuando la empresa configura que el vendedor no puede realizar un movimiento sin la aprobacion del supervisor 
            
//             // this.state.ConfirmacionMov = true;
//             // return (
//             //     <label className="col-12">No hay confirmación </label>
//             // )
//         }
//     }

// }

class MovimientosCaja extends React.Component{
    render(){
        return(
            <React.Fragment>
            {/* <div className="row form-group col-12">   */}
            {/* <div className="col-4">
            <ListMovimientos 
                state = {this.props.state}
            />
            </div> */}
            {/* formulario para registrar un movimiento */}
            <form onSubmit={this.props.addMovimientoCaja} className="d-flex justify-content-center">
                {/* <div className="card cardEmpresas bg-light col-12"> */}
                    {/* <div className=" bg-primary text-white text-center card-header">Movimientos de Caja en Efectivo</div> */}
                        {/* <div className="card-body col-12"> */}
                            <div className="almacenDiv">
                                <b className="ml-4">Monto:</b>
                                <div className="input__Almacen">
                                    <input className="input__linea" name="Monto" 
                                        onChange={this.props.handleChangeMonto} 
                                        onBlur={this.props.montoEntradasVacio}
                                        onFocus={(e) => e.target.select()}
                                        type="number" step="any" min="0.01" 
                                        value={this.props.state.Monto}>
                                    </input>
                                    {/* <label className="col-3">Movimiento:</label>
                                    <select required className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.props.handleChangeTipoMovimiento} value={this.props.state.TipoMovimiento} aria-haspopup="true" aria-expanded="false" >
                                        <option value="Entrada" >Entrada</option>
                                        <option value="Salida" >Salida</option>
                                    </select> */}
                                    {/* <div className="row form-group col-12"></div> Salto de linea antes de 'observacion' en el formulario 'Movimiento de Caja' */}
                                    {/* <BotonAdd
                                        type="button"
                                        onClick={this.props.openModalConfirmarSupervisor}
                                    /> */}
                                </div>
                                <div className="input__Almacen">
                                    <b className="ml-4">Observación:</b>
                                    <div className="input__Almacen">
                                        <input className="input__linea"  onChange={this.props.handleChange} name="Observacion" value={this.props.state.Observacion}></input>
                                    </div>
                                    {/* CONFIRMACION SUPERVISOR - Se debe configurar la empresa o por permisos de roles de usuario */}
                                    {/* {this.props.confirmacionSupervisor()} */}
                                    
                                    
                                    {/* Si es configurable, se debe cambiar la confirmacion de dos lineas de abajo */}
                                    {/* <div className="col-10"></div> */}
                                    <div align="right">
                                        <BotonAdd className="mt-2 mb-2"/>
                                    </div> 
                                </div>
                                
                                        <ListMovimientos 
                                            state = {this.props.state}
                                        />
                                </div>
                        {/* </div> */}
                {/* </div> */}
            </form>
                {/* <div className="col-12"><br/></div>
                <div className="col-6"></div>
                 */}
                {/* <Modal
                isOpen={this.props.state.modalIsOpenConfirmarSupervisor} onClose={this.props.handleCloseModalConfirmarSupervisor}
                >
                    <ConfirmacionSupervisor
                        state = {this.props.state}
                        handleChange = {this.props.handleChange}
                        confirmaSupervisorMov = {this.confirmaSupervisorMov}
                    />
                </Modal> */}

                <Modal
                    isOpen={this.props.state.modalIsOpenCierre} onClose={this.props.handleCloseModalCierre} title="CERRAR CAJA"
                >
                    {/* Aqui se manda el componente "TurnoCerrar" por turno */}
                    <TurnoCierre 
                        state={this.props.state}
                        handleChange = {this.props.handleChange}
                        CerrarTurno = {this.props.CerrarTurno}
                        handleChangeArqueo = {this.props.handleChangeArqueo}
                        CalcularArqueo = {this.props.CalcularArqueo}
                        />
                    </Modal>
                {/* <div className="col-5"></div> */}
        {/* </div> */}
        </React.Fragment>
        )
    }
}

class TurnoApertura extends React.Component{ //Va todo el formulario de apertura de caja por turno
    render(){
        return(
            <React.Fragment>
                <form >
                    <div className="">
                        <div className="mt-4">
                            <b className="ml-2 mt-4 mr-2">Caja: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <select required className="input__linea mt-2 ml-2 mr-2 col-11" name="IdCaja" onChange={this.props.handleChange} value={this.props.state.IdCaja}>{
                                    this.props.state.dataC.Cajas.map((obj) => {
                                        return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option> 
                                    })}
                                </select>
                            </div>
                        </div>

                        {/* <div className="">
                            <b className="ml-2 mt-4 mr-2">Supervisor: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <input type="text" 
                                className="input__linea mt-2 ml-2 mr-2 col-11" 
                                name="SupervisorTurno" 
                                placeholder="Usuario" 
                                onChange={this.props.handleChange}></input>
                            </div>
                        </div>

                        <div className="">
                            <b className="ml-2 mt-4 mr-2">Contraseña: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <input type="password" className="input__linea mt-2 ml-2 mr-2 col-11" name="Password" placeholder="Contraseña" onChange={this.props.handleChange}></input>
                                {/* <div className="col-1"></div> 
                                <BotonCheck title="Confirmar Supervisor" type="button" onClick={this.props.confirmaSupervisor}/> {/* Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar 
                            </div>
                        </div> */}
                    
                        <div className="">
                            <b className="ml-2 mt-4 mr-2" >Monto Apertura: </b> 
                            <div className="input__Almacen mr-2 ml-2">
                                <input 
                                    name="MontoInicial" 
                                    className="input__linea mt-2 ml-2 mr-2 col-11" 
                                    type="number" step="any" min="0" 
                                    value={this.props.state.MontoInicial}
                                    onFocus={(e) => e.target.select()}
                                    onChange={this.props.handleChange} 
                                    onBlur={this.props.montoAperturaVacio}
                                    />
                            </div>
                        </div>

                        <div className="almacenDiv">
                            <b className="ml-2 mt-4 mr-2" >Observación: </b> 
                            <div className="input__Almacen mr-2 ml-2">
                                <input 
                                    type="text"
                                    name="ObservacionApertura" 
                                    className="input__linea mt-2 ml-2 mr-2 col-11" 
                                    value={this.props.state.ObservacionApertura}
                                    onChange={this.props.handleChange}
                                    />
                            </div>
                                </div>
                            <div align="center"className="mb-2" >
                                <BotonAperturar title="Aperturar Caja" 
                                className="ml-4 mt-2" 
                                // hidden={this.props.state.GuardarEnAperturarCaja} 
                                type="button" 
                                onClick={this.props.AperturarTurno}/> 
                            </div>
                    </div>
                </form>
            </React.Fragment>
        )
    }
}

class TurnoCierre extends React.Component{ //Va todo el formulario de cierre de caja por turno
    render(){
        return(
            <React.Fragment>
                <form onSubmit={this.props.CerrarTurno}>
                    <ul className="nav nav-tabs mt-1" id="pills-tab" role="tablist">
                        <li className="nav-item">
                            <a className="nav-link active text-secondary" id="pills-Montos-tab" data-toggle="pill" href="#pills-montos" role="tab" aria-controls="pills-montos" aria-selected="true">Ingreso de montos</a>
                        </li>
                        <li hidden={this.props.state.ArqueoShow} className="nav-item">
                            <a className="nav-link text-secondary" id="pills-Arqueo-tab" data-toggle="pill" href="#pills-arqueo" role="tab" aria-controls="pills-arqueo" aria-selected="false">Arqueo de Caja</a>
                        </li>
                    </ul>
                    <div className="tab-content" id="pills-tabContent">
                    {/* Se va a mostrar el MONTO INICIAL, LOS MONTOS FINALES DEL SISTEMA y se va a ingresa MONTOS FISICOS, En una TABLA, para saber si cuadran */}
                    <div className="tab-pane fade show active" id="pills-montos" role="tabpanel" aria-labelledby="pills-Montos-tab">
                        
                            <div align="center">
                                <b>Monto Apertura: {this.props.state.MontoInicial} </b> 
                            </div><table className="table table-hover">
                                <thead className="text-center">
                                    <tr>
                                        <th text="center" align="center" scope="col-6">Tipo de monto</th>
                                        <th scope="col-2" align="center">Monto Sistema</th>
                                        <th scope="col-1" > Monto Físico</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><img src={EfectivoLogo}/>Efectivo</td>
                                        <td align="center">S/. {this.props.state.MontoFinalEfectivoSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" disabled={!this.props.state.ArqueoShow} onChange={this.props.handleChange} type="number"step="0.1" placeholder="Monto Físico" name="MontoFinalEfectivoFisico" value={this.props.state.MontoFinalEfectivoFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><img src={MasterCardLogo}/>Tarjeta MasterCard  </td>
                                        <td align="center">S/. {this.props.state.MontoFinalTarjetaMasterCardSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number" step="0.01" placeholder="MasterCard" name="MontoFinalTarjetaMasterCardFisico"  defaultValue={this.props.state.MontoFinalTarjetaMasterCardFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><img src={VisaLogo}/>Tarjeta Visa </td>
                                        <td align="center">S/. {this.props.state.MontoFinalTarjetaVisaSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number"step="0.01" placeholder="Visa" name="MontoFinalTarjetaVisaFisico"  defaultValue={this.props.state.MontoFinalTarjetaVisaFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><img src={AmericanLogo}/>Tarjeta American Express </td>
                                        <td align="center">S/. {this.props.state.MontoFinalTarjetaAmericanSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number"step="0.01" placeholder="American Express" name="MontoFinalTarjetaAmericanFisico"  defaultValue={this.props.state.MontoFinalTarjetaAmericanFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><img src={otrasTarjetas}/>Otra Tarjeta </td>
                                        <td align="center">S/. {this.props.state.MontoFinalOtraTarjetaSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number"step="0.01" placeholder="Otra Tarjeta" name="MontoFinalOtraTarjetaFisico"  defaultValue={this.props.state.MontoFinalOtraTarjetaFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><img src={credito}/>Ventas a Crèdito </td>
                                        <td align="center">S/. {this.props.state.MontoFinalCreditoSistema.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        {/* <td>
                                            <input onChange={this.props.handleChange} type="number" placeholder="Otra Tarjeta" name="MontoFinalOtraTarjetaFisico"  defaultValue={this.props.state.MontoFinalOtraTarjetaFisico}></input>
                                        </td> */}
                                    </tr>
                                    <tr>
                                        <td><i class="fas fa-percent"></i> Redondeo Comprobante Aceptados</td>
                                        <td align="center">S/. {this.props.state.redondeoRVAceptados.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        {/* <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number"step="0.01" placeholder="Otra Tarjeta" name="MontoFinalOtraTarjetaFisico"  defaultValue={this.props.state.MontoFinalOtraTarjetaFisico}></input>
                                        </td> */}
                                    </tr>
                                    <tr>
                                        <td><i class="fas fa-percent"></i> Redondeo Comprobante Anulados</td>
                                        <td align="center">S/. {this.props.state.redondeoRVAnulados.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
                                        {/* <td>
                                            <input onFocus={(e) => e.target.select()}className="input__linea" onChange={this.props.handleChange} type="number"step="0.01" placeholder="Otra Tarjeta" name="MontoFinalOtraTarjetaFisico"  defaultValue={this.props.state.MontoFinalOtraTarjetaFisico}></input>
                                        </td> */}
                                    </tr>
                                </tbody>
                            </table>  
                            <div align="center">
                                <label >Monto Final Total Sistema:  {(parseFloat(this.props.state.MontoFinalTotal)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})} </label> 
                            </div>
                            <div align="center">
                                <label >Monto Final Total Físico:  {( parseFloat(this.props.state.MontoFinalEfectivoFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaMasterCardFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaVisaFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaAmericanFisico) +
                                                            parseFloat(this.props.state.MontoFinalOtraTarjetaFisico)).toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})} </label>      
                            </div>
                            <div className="col-3"></div>
                            <div align="center" className="mb-4">
                                <BotonCerrarCajaLetras type="submit"/>   
                            </div>
                    </div>
                    
                    {/* Aqui va el arqueo de caja, donde se van a colocar la cantidad de cada moneda/billete */}
                    <div  className="tab-pane fade" id="pills-arqueo" role="tabpanel" aria-labelledby="pills-Arqueo-tab">
                            <div align="right">
                                <BotonLetrasVerdeOscuro
                                    onClick={this.props.CalcularArqueo}
                                    className="mt-2 mb-2 mr-2"
                                >
                                    Calcular
                                </BotonLetrasVerdeOscuro>
                                {/* <button className="btn btn-outline-primary fas fa-arrow-alt-circle-up" > Calcular</button> */}
                            </div>
                            <table className="table table-hover">
                                <thead className="text-center">
                                    <tr>
                                        <th scope="col-1" text="center" align="center">Billete</th>
                                        <th scope="col-1" align="center">Cantidad</th>
                                        <th scope="col-1" text="center" align="center">Monedas</th>
                                        <th scope="col-1" align="center">Cantidad</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td align="center"><img src={Doscientos}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Billetes de S/200" type="number" name="billetes200" defaultValue={this.props.state.billetes200} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={Cinco}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Monedas de S/5" type="number" name="monedas5" defaultValue={this.props.state.monedas5} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Cien}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Billetes de S/100" type="number" name="billetes100" defaultValue={this.props.state.billetes100} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={Dos}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Monedas de S/2"type="number" name="monedas2" defaultValue={this.props.state.monedas2} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Cincuenta}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Billetes de S/50" type="number" name="billetes50" defaultValue={this.props.state.billetes50} onChange={this.props.handleChangeArqueo}  min={0} ></input>
                                        </td>
                                        <td align="center"><img src={Uno}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Monedas de S/1"type="number" name="monedas1" defaultValue={this.props.state.monedas1} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Veinte}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Billetes de S/20" type="number" name="billetes20" defaultValue={this.props.state.billetes20} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                        <td align="center"><img src={CincuentaM}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Monedas de S/0.50" type="number" name="monedas05" defaultValue={this.props.state.monedas05} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Diez}/></td>
                                        <td align="center"> 
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Billetes de S/10" type="number" name="billetes10" defaultValue={this.props.state.billetes10} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={VeinteM}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()}className="input__linea col-6" placeholder="Monedas de S/0.20" type="number" name="monedas02" defaultValue={this.props.state.monedas02} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"></td>
                                        <td align="center"></td>
                                        <td align="center"><img src={DiezM}/></td>
                                        <td align="center">
                                            <input onFocus={(e) => e.target.select()} className="input__linea col-6" placeholder="Monedas de S/0.10" type="number" name="monedas01" defaultValue={this.props.state.monedas01} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                </tbody>
                            </table> 
                            
                    </div>  
                </div>
            </form>
            </React.Fragment>
        )
    }
}

export default AperturarTurnosMovcaja;