import React from 'react';
import PageLoading from '../PageLoading.js';
//Header
import Header from "../Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
//Modales
import Modal from "../../componentes/Modal.js";
//Logos Tarjetas
import VisaLogo from "../images/TarjetasLogo/Visa-LogoPequeño.png";
import MasterCardLogo from "../images/TarjetasLogo/MasterCardLogoPequeño.png";
import AmericanLogo from "../images/TarjetasLogo/AmericanExpressLogoPequeño.png";
import EfectivoLogo from "../images/TarjetasLogo/LogoEfectivo.png";
import otrasTarjetas from "../images/TarjetasLogo/otrasTarjetas.png";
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

import { isNull } from 'util';
import { tsMethodSignature } from '@babel/types';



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

            MontoInicial:'',
            MontoVentasSistema:0, //
            MontoVentasContadoTotalSistema:0,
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
            tipoObtenerMovimientos:'',  
            IdSupervisorMov:null, //Por ahora, se elige un usuario y se valida con su clave. Tiene que ver un tema de permisos, roles y usuarios para poder obtener el superviso que le dará el permiso para el movimiento
            SupervisorMov:'',
            PasswordMov:'',
            ConfirmacionMov:false,
            TipoMovimiento:'Seleccionar',
            Monto:0,
            Observacion:'',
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
        this.loadImage = this.loadImage.bind(this)
    }

    componentDidMount(){
        //si la sesión está iniciada traer su información. Enviar el IdTurnoCaja y verifico si la fecha fin esta null, si esta null quiere decir que no esta cerrado el turno y se debe montar todo el contenido
        this.verificarTurno();
        
        //this.getMontoFinalSistema();
        
        //Tengo que verificar si hay una sesión, si hay debo obtener el IdTurno y mandarlo para ver si la fecha es null o no, si es null
        //Mando todo el turno y lo muestro para que se mantenga la informacion
        
        //Si no es null me retorna una confirmacion para aperturar nueva caja.

        //this.obtenerMovimientos()
    }
    
     loadImage = async(url) => {
    const response = await fetch(`/api/empresas/Logos/traer/${url}`);
    const data = response
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      // img.style.height = "40px";
      // img.style.width = "40px";
      
      console.log("getLogos ",data)
      img.src = data.url
    });
  }

    AperturarTurno = async(e) =>{  //Otro Componente
        //Aqui va todo el modal con la información para aperturar una caja
        //e.preventDefault()
        
        try{
            const res = await fetch(`/api/cajas/aperturar/turno`,{
                method:'POST',
                body: JSON.stringify({
                    IdCaja: this.state.IdCaja,  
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
            //console.log(rpta[0][0], rpta[1][0], rpta[2][0]) //00 es el IdTurnoCaja y el 10 es ManejaArqueo (En base a esto se musestra el arqueo, se activa/Desactiva el ingreso monto final) y 20 es para saber si el supervisor aprueba o no los movimientos
            if (rpta[1][0] == 1) {
                this.setState({
                    ArqueoShow: false
                })
            }else {
                this.setState({
                    ArqueoShow: true
                })
            }

            if (rpta[2][0] == 1) {
                this.setState({
                    SupEnMov: false
                })
            }else {
                this.setState({
                    SupEnMov: true
                })
            }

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
        this.setState({loading:true, error:null})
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
                    IdSupervisor: data.Turno[0][0].IdSupervisorTurno, 
                    MontoInicial: parseFloat(data.Turno[0][0].MontoInicial),
                    MontoFinalEfectivoSistema: parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema), 
                    MontoFinalEfectivoSistemaTemp:parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema),
                    //Revisar si es necesario traer los datos cada vez que se verifica el turno o solo al cierre
                    MontoFinalTarjetaMasterCardSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaMasterCardSistema),
                    MontoFinalTarjetaVisaSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaVisaSistema),
                    MontoFinalTarjetaAmericanSistema:parseFloat(data.Turno[0][0].MontoFinalTarjetaAmericanSistema),
                    MontoFinalOtraTarjetaSistema:parseFloat(data.Turno[0][0].MontoFinalOtraTarjetaSistema),

                    Saldo:parseFloat(data.Turno[0][0].MontoFinalEfectivoSistema)
                })
                //console.log("AAAAAAA",data.Turno[0])
                //Verificar con un if si lo que retorna es el turno entero o null para mostrar Aperturar o Cerrar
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

        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/`);// ${this.state.IdTurno}El idTurno debe ser dinámico, se debe capturar el Idturno ni bien se crea una apertura - Puede ser enviado por props
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
            //console.log(data)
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
        //console.log("HCTipoMovimiento: ",this.state.MontoFinalEfectivoSistemaTemp)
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
            console.log("Entrada: ",parseFloat(this.state.MontoFinalEfectivoSistema))
            try{
                const res = await fetch(`/api/cajas/addMov`,{
                    method:'POST',
                    body: JSON.stringify({
                        //IdTurno: this.state.IdTurno,
                        IdSupervisor: this.state.IdSupervisorMov,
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
                console.log("Salida: ",parseFloat(this.state.MontoFinalEfectivoSistema))
                try{
                    const res = await fetch(`/api/cajas/addMov`,{
                        method:'POST',
                        body: JSON.stringify({
                            //IdTurno: this.state.IdTurno,
                            IdSupervisor: this.state.IdSupervisorMov,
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
                console.log("Nada: ",parseFloat(this.state.MontoFinalEfectivoSistema), " +- ", parseFloat(this.state.Monto))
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
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/cajas/SinTurnos`);//El idSucursal debe ser dinámico, se debe capturar de algun lado ni bien se crea una apertura (sesión) - Puede ser enviado por props
            const data = await response.json();
            //console.log(data)
            this.setState({
                loading: false,
                dataC: data,
                IdCaja: data.Cajas[0].IdCaja
            })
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
            TipoMovimiento:'Seleccionar',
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
        this.setState({loading:true, error:null})
        console.log('MFV 1 : ',this.state.MontoVentasSistema, ' - ',)
        try {
            
            const response = await fetch(`/api/cajas/cierre/montosfinales/`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataM: data, //Se guardan los montos de los reg de venta
            })
            console.log("1 ",data)
            let posicion = -1;
            if(data[0][0].length == 0 && data[0][1].length == 0)
            {
                //console.log('aaaaaaaa')
                this.setState({
                    MontoFinalEfectivoSistema: this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalEfectivoSistemaTemp:this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalTarjetaMasterCardSistema:0,
                    MontoFinalTarjetaVisaSistema:0,
                    MontoFinalTarjetaAmericanSistema:0,
                    MontoFinalOtraTarjetaSistema:0,
                    MontoVentasSistema:0,
                    MontoVentasContadoTotalSistema:0

                })
            }
            //Aca va si data00 es null se llena con la info de data 01 y visceversa. Revisar si es necesario el for o se cambia por el map
            else if(data[0][0].length != 0 && data[0][1].length == 0){ //Hay 00 y no hay 01
                console.log("sin vales")
                data[0][0].map((obj) => {
                    console.log(this.state.MontoFinalEfectivoSistema)
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(obj.TotalPorTipoPago),
                            MontoVentasSistema: this.state.MontoVentasSistema + parseFloat(obj.TotalPorTipoPago)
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
                    console.log("2 ",this.state.MontoVentasContadoTotalSistema)
                })
                // this.setState({
                //     MontoVentasSistema: data[0][0][0].TotalPorTipoPago,
                // })
                console.log('MFV SV: ',this.state.MontoVentasSistema, ' - ',data[0][0][0].TotalPorTipoPago)
            }else if(data[0][0].length == 0 && data[0][1].length != 0){
                data[0][1].map((obj) => {
                    console.log(obj)
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasSistema: this.state.MontoVentasSistema + parseFloat(data[0][1][posicion].TotalPorTipoPagoVales)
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
                    console.log("3 ",this.state.MontoVentasContadoTotalSistema)
                })
                // this.setState({
                //     MontoVentasSistema: data[0][1][0].TotalPorTipoPagoVales,
                    
                // })
                console.log('MFV SRV: ',this.state.MontoVentasSistema, ' - ',data[0][1][0].TotalPorTipoPagoVales)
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
                                console.log("Coincide -> ",data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
                                if(k == 1){
                                    this.setState({
                                        MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales),
                                        MontoVentasSistema: this.state.MontoVentasSistema + parseFloat(data[0][0][i].TotalPorTipoPago + data[0][1][j].TotalPorTipoPagoVales)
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
                                console.log("4 ",this.state.MontoVentasContadoTotalSistema)
                                break;
                            }else if (k == data[0][0][i].IdTipoPago && k != data[0][1][j].IdTipoPago) {
                                numb++
                                if (numb == data[0][1].length){
                                    console.log("Solo coincide en A -> ",data[0][0][i].TotalPorTipoPago)
                                    if(k == 1){
                                        this.setState({
                                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][0][i].TotalPorTipoPago),
                                            MontoVentasSistema: this.state.MontoVentasSistema + parseFloat(data[0][0][i].TotalPorTipoPago)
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
                                    console.log("5 ",this.state.MontoVentasContadoTotalSistema)
                                    break;
                                }
                            }else if(k == data[0][1][j].IdTipoPago && k != data[0][0][i].IdTipoPago){
                                numa++;
                                if (numa == data[0][0].length){
                                    console.log("Solo coincide en B -> ",data[0][1][j].TotalPorTipoPagoVales)
                                    if(k == 1){
                                        this.setState({
                                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema +  parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasContadoTotalSistema: this.state.MontoVentasContadoTotalSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasSistema: this.state.MontoVentasSistema + parseFloat(data[0][1][j].TotalPorTipoPagoVales)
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
                                    console.log("6 ",this.state.MontoVentasContadoTotalSistema)
                                    break;
                                   
                                }
                            }
                        }
                        if(interruptor == 1)
                            break;
                    }
                }
                // this.setState({
                //     MontoVentasSistema: data[0][0][0].TotalPorTipoPago + data[0][1][0].TotalPorTipoPagoVales, //Error es que no siempre la posicion 010 es la de ventas efectivo ya que si no existe por defecto sera otra.
                    
                // })
                console.log('MFV RV+V: ',this.state.MontoVentasSistema, ' = ',data[0][0][0].TotalPorTipoPago, ' + ',data[0][1][0].TotalPorTipoPagoVales)
                
            }

            this.setState({
                MontoFinalTotal: (parseFloat(this.state.MontoFinalEfectivoSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaMasterCardSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaVisaSistema) + 
                                  parseFloat(this.state.MontoFinalTarjetaAmericanSistema) + 
                                  parseFloat(this.state.MontoFinalOtraTarjetaSistema) ),
                //MontoVentasSistema: data[0][0][0].TotalPorTipoPago
            })

            //******************* si comento esto se soluciona el problema de la impresion, analizar el porque pasa esto (cuando no hay ventas) */
            
            console.log('MF: ',this.state.MontoFinalTotal,' = ',
                        'MFES: ', this.state.MontoFinalEfectivoSistema ,' + ',
                        'MFTMC: ',this.state.MontoFinalTarjetaMasterCardSistema ,' + ',
                        'MFTV: ',this.state.MontoFinalTarjetaVisaSistema, ' + ',
                        'MFTA: ',this.state.MontoFinalTarjetaAmericanSistema, ' + ',
                        'MFOT: ',this.state.MontoFinalOtraTarjetaSistema, ' + ',
                        'MI: ',parseFloat(this.state.MontoInicial), ' + ',
                        'ME: ',this.state.MontoEntradas, ' - ',
                        'MS: ',this.state.MontoSalidas, ' - ',
                        'MFVC: ', this.state.MontoVentasContadoTotalSistema
                        )
            this.handleSavePDF();
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    CerrarTurno = async(e) => {
        e.preventDefault();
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
            MontoVentasSistema:0,
            MontoFinalEfectivoSistema:0, 
            MontoFinalEfectivoSistemaTemp:0,
            MontoFinalTarjetaMasterCardSistema:0,
            MontoFinalTarjetaVisaSistema:0,
            MontoFinalTarjetaAmericanSistema:0,
            MontoFinalOtraTarjetaSistema:0,
            MontoVentasContadoTotalSistema:0,
            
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
            TipoMovimiento:'Seleccionar',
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
                                        (parseFloat(this.state.monedas01 * 0.1))).toFixed(2)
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
        //this.obtenerUsuarios() Cuando le das click al boton recien te trae los usuarios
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
    //Aqui va la funcion contraria a la que se hace al abrir el modal
    console.log(this.state.MontoVentasContadoTotalSistema)
    let posicion = -1;
            if(this.state.dataM[0][0].length == 0 && this.state.dataM[0][1].length == 0)
            {
                //console.log('aaaaaaaa')
                //Revisar acá si al hacer ventas se malogran los calculos
            
                this.setState({
                    MontoFinalEfectivoSistema: this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalEfectivoSistemaTemp:this.state.MontoInicial+this.state.MontoEntradas - this.state.MontoSalidas,
                    MontoFinalTarjetaMasterCardSistema:0,
                    MontoFinalTarjetaVisaSistema:0,
                    MontoFinalTarjetaAmericanSistema:0,
                    MontoFinalOtraTarjetaSistema:0,
                    MontoVentasContadoTotalSistema:0,
                    MontoVentasSistema:0

                })
                console.log("A ",this.state.MontoVentasContadoTotalSistema)
            }
            //Aca va si this.state.dataM00 es null se llena con la info de this.state.dataM 01 y visceversa. Revisar si es necesario el for o se cambia por el map
            else if(this.state.dataM[0][0].length != 0 && this.state.dataM[0][1].length == 0){ //Hay 00 y no hay 01
                this.state.dataM[0][0].map((obj) => {
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago),
                            MontoVentasSistema: this.state.MontoVentasSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 2){
                        this.setState({
                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 3){
                        this.setState({
                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 4){
                        this.setState({
                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago)
                        })
                    }
                    if(obj.IdTipoPago == 5){
                        this.setState({
                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema - parseFloat(this.state.dataM[0][0][posicion].TotalPorTipoPago)
                        })
                    }
                })
                // this.setState({
                //     MontoVentasSistema: this.state.dataM[0][0][0].TotalPorTipoPago
                // })
            }else if(this.state.dataM[0][0].length == 0 && this.state.dataM[0][1].length != 0){
                this.state.dataM[0][1].map((obj) => {
                    posicion ++;
                    if(obj.IdTipoPago == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales),
                            MontoVentasSistema: this.state.MontoVentasSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 2){
                        this.setState({
                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 3){
                        this.setState({
                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 4){
                        this.setState({
                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                    if(obj.IdTipoPago == 5){
                        this.setState({
                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema - parseFloat(this.state.dataM[0][1][posicion].TotalPorTipoPagoVales)
                        })
                    }
                })
                // this.setState({
                //     MontoVentasSistema: this.state.dataM[0][1][0].TotalPorTipoPagoVales
                // })
            }else{
    let interruptor,numb, numa;
    for (let k = 1; k<6; k++){
        interruptor = 0;
        numb = 0;
        numa = 0;
        for (let i = 0; i<this.state.dataM[0][0].length; i++){
            for (let j = 0; j<this.state.dataM[0][1].length; j++){
                //console.log(k, " -> ", this.state.dataM[0][0][i].IdTipoPago, " -> ", this.state.dataM[0][1][j].IdTipoPago);
                if (k == this.state.dataM[0][0][i].IdTipoPago && k == this.state.dataM[0][1][j].IdTipoPago){
                    //console.log("Coincide -> ",this.state.dataM[0][0][i].TotalPorTipoPago - this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                    if(k == 1){
                        this.setState({
                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema -  parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                            MontoVentasSistema: this.state.MontoVentasSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                        })
                    }
                    if(k == 2){
                        this.setState({
                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                        })
                    }
                    if(k == 3){
                        this.setState({
                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                        })
                    }
                    if(k == 4){
                        this.setState({
                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                        })
                    }
                    if(k == 5){
                        this.setState({
                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago + this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                        })
                    }
                    interruptor = 1;
                    break;
                }else if (k == this.state.dataM[0][0][i].IdTipoPago && k != this.state.dataM[0][1][j].IdTipoPago) {
                            numb++
                            if (numb == this.state.dataM[0][1].length){
                                //console.log("Solo coincide en A -> ",this.state.dataM[0][0][i].TotalPorTipoPago)
                                if(k == 1){
                                    this.setState({
                                        MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago),
                                        MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema -  parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago),
                                        MontoVentasSistema: this.state.MontoVentasSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago),
                                    })
                                }
                                if(k == 2){
                                    this.setState({
                                        MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago)
                                    })
                                }
                                if(k == 3){
                                    this.setState({
                                        MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago)
                                    })
                                }
                                if(k == 4){
                                    this.setState({
                                        MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago)
                                    })
                                }
                                if(k == 5){
                                    this.setState({
                                        MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema - parseFloat(this.state.dataM[0][0][i].TotalPorTipoPago)
                                    })
                                }
                                interruptor = 1;
                                console.log("D ",this.state.MontoVentasContadoTotalSistema)
                                break;
                            }
                        }else if(k == this.state.dataM[0][1][j].IdTipoPago && k != this.state.dataM[0][0][i].IdTipoPago){
                                numa++;
                                if (numa == this.state.dataM[0][0].length){
                                    //console.log("Solo coincide en B -> ",this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                                    if(k == 1){
                                        this.setState({
                                            MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                                            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                                            MontoVentasSistema: this.state.MontoVentasSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales),
                                        })
                                    }
                                    if(k == 2){
                                        this.setState({
                                            MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                                        })
                                    }
                                    if(k == 3){
                                        this.setState({
                                            MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                                        })
                                    }
                                    if(k == 4){
                                        this.setState({
                                            MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                                        })
                                    }
                                    if(k == 5){
                                        this.setState({
                                            MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema - parseFloat(this.state.dataM[0][1][j].TotalPorTipoPagoVales)
                                        })
                                    }
                                    interruptor = 1;
                                    break;
                                }
                            }
                        }
                        if(interruptor == 1)
                            break;
                    }
                }
            }
    //console.log(this.state.MontoFinalTotal)
    this.setState({
        MontoFinalTotal: (parseFloat(this.state.MontoFinalEfectivoSistema) - 
                          parseFloat(this.state.MontoFinalTarjetaMasterCardSistema) - 
                          parseFloat(this.state.MontoFinalTarjetaVisaSistema) - 
                          parseFloat(this.state.MontoFinalTarjetaAmericanSistema) - 
                          parseFloat(this.state.MontoFinalOtraTarjetaSistema) ),
                          MontoVentasContadoTotalSistema: 0
    })
    console.log('Cerrar Modal: MF: ',this.state.MontoFinalTotal,' = ',
                'MFES: ', this.state.MontoFinalEfectivoSistema ,' + ',
                'MFES: ', this.state.MontoFinalEfectivoSistema ,' + ',
                'MFTMC: ',this.state.MontoFinalTarjetaMasterCardSistema ,' + ',
                'MFTV: ',this.state.MontoFinalTarjetaVisaSistema, ' + ',
                'MFTA: ',this.state.MontoFinalTarjetaAmericanSistema, ' + ',
                'MFOT: ',this.state.MontoFinalOtraTarjetaSistema, ' + ',
                'MI: ',parseFloat(this.state.MontoInicial), ' + ',
                'ME: ',this.state.MontoEntradas, ' - ',
                'MS: ',this.state.MontoSalidas, ' - ',
                'MVCTS',this.state.MontoVentasContadoTotalSistema
                )
    }

    handleClickNuevoCierre = (e)=>{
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

    handleChangeArqueo = (e)=>{
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
        //console.log(e.target.name, " - ", e.target.value)
    }

    TraerInfoPDF = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/cierreTurno/InfoPDF/`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataPdf: data
            })
            console.log("Info de pdf --------- ",data[0]) //Posicion [1] = boletas, facturas, etc; Posicion [2] = vales; Se debe recorrer con un map.        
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
        

        const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth =  doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        
        const logoP = this.loadImage(this.state.dataPdf[0][0][0].Ruc); //Cambiar por Files/Logos
        const logo = await logoP;
        doc.addImage(logo, "JPEG", 13, 10, 55, 0);

        doc.setDrawColor(0, 0, 0);
        doc.line(4, 25, 76, 25);

        const ComprobanteStyle = new Style(10, "bold", 1);
        const ComprobanteSection = new Section(
            doc,
            24,
            30,
            ComprobanteStyle,
            55
        );
    
        const ComprobanteSection2 = new Section(
            doc,
            29,
            ComprobanteSection.y + 4,
            ComprobanteStyle,
            ComprobanteSection.width
        );

        ComprobanteSection.write("CIERRE DE CAJA".toUpperCase());
        ComprobanteSection2.write(`${this.state.dataPdf[0][0][0].NombreCaja}`.toUpperCase());

        doc.setDrawColor(0, 0, 0);
        doc.line(4, ComprobanteSection.y + 2.5, 76, ComprobanteSection.y + 2.5);

         /** Empresa Info**/

        const EmpresaTittleStyle = new Style(9, "normal", 1);
        const EmpresaTittleSection = new Section(
            doc,
            4,
            ComprobanteSection2.y + 3.2,
            EmpresaTittleStyle,
            ComprobanteSection.width
        );

        EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].Ruc}`, EmpresaTittleStyle);
        EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].RazonSocial}`.toUpperCase(), EmpresaTittleStyle);
        
        const EmpresaDataStyle = new Style(7, "normal", 1);
        const EmpresaDataSection = new Section(
          doc,
          EmpresaTittleSection.x,
          EmpresaTittleSection.y,
          EmpresaDataStyle,
          EmpresaTittleSection.width
        );
        EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Direccion}`.toUpperCase());
        EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Nombre}`.toUpperCase());

        const usuarioStyle = new Style(8, "normal", 1);
        const usuarioSection = new Section(
          doc,
          EmpresaDataSection.x,
          EmpresaDataSection.y + 4,
          usuarioStyle,
          EmpresaDataSection.width
        );
       
        usuarioSection.write(`FECHA DE EMISIÓN: ${this.ToDay()}`);
        usuarioSection.write(
            `USUARIO: ${this.state.dataPdf[0][0][0].Usuario}`,
            usuarioSection
        );
        usuarioSection.write(
            `SUPERVISOR: ${this.state.dataPdf[0][0][0].Supervisor}`,
            usuarioSection
        );
        usuarioSection.write(` `,usuarioSection);

        doc.setDrawColor(0, 0, 0); 
        doc.line(4, usuarioSection.y, 76, usuarioSection.y);

        const MontosStyle = new Style(9, "normal", 1);
        const MontosSection = new Section(
            doc,
            4,
            usuarioSection.y + 4,
            MontosStyle,
            usuarioSection.width
        );

        MontosSection.write(`           TIPO                             MONTO`, MontosStyle);

        doc.setDrawColor(0, 0, 0); 
        doc.line(4, MontosSection.y, 76, MontosSection.y);

        const TipoMontoStyle = new Style(9, "normal", 1);
        const TipoMontoSection = new Section(
            doc,
            4,
            MontosSection.y + 4,
            TipoMontoStyle,
            MontosSection.width
        );

        TipoMontoSection.write(`Ventas Efectivo                  ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoVentasSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(`T. MasterCard                     ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoFinalTarjetaMasterCardSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(`T. Visa                                 ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoFinalTarjetaVisaSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(`T. American                         ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoFinalTarjetaAmericanSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(`Otra Tarjeta                         ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoFinalOtraTarjetaSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(` `, TipoMontoStyle); 
        TipoMontoSection.write(`Ventas Contado                   ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoVentasContadoTotalSistema).toFixed(2)}`, TipoMontoStyle);
        TipoMontoSection.write(`Ventas Crédito             `, TipoMontoStyle);
        TipoMontoSection.write(` `, TipoMontoStyle);
        TipoMontoSection.write(`TOTAL VENTAS             `, TipoMontoStyle);

        // doc.setDrawColor(0, 0, 0); 
        // doc.line(4, TipoMontoSection.y, 76, TipoMontoSection.y);

        const TotalStyle = new Style(9, "normal", 1);
        const TotalSection = new Section(
            doc,
            4,
            TipoMontoSection.y + 1,
            TotalStyle,
            TipoMontoSection.width
        );

        //TotalSection.write(`T. CONTADO                           ${(this.state.MontoFinalTotal).toFixed(2)}`, TotalStyle);
       
        doc.setDrawColor(0, 0, 0); 
        doc.line(4, TotalSection.y, 76, TotalSection.y);

        const EfectivoEnCajaStyle = new Style(10, "bold", 1);
        const EfectivoEnCajaSection = new Section(
            doc,
            23,
            TotalSection.y + 4,
            EfectivoEnCajaStyle,
            TotalSection.width
        );

        EfectivoEnCajaSection.write("MONTO EN CAJA");

        doc.setDrawColor(0, 0, 0);
        doc.line(4, EfectivoEnCajaSection.y, 76, EfectivoEnCajaSection.y);

        const DatosStyle = new Style(9, "normal", 1);
        const DatosSection = new Section(
            doc,
            4,
            EfectivoEnCajaSection.y + 4,
            DatosStyle,
            EfectivoEnCajaSection.width
        );

        DatosSection.write(`Monto Inicial                    ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoInicial).toFixed(2)}`, DatosStyle);
        DatosSection.write(`Entradas                             ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoEntradas).toFixed(2)}`, DatosStyle);
        DatosSection.write(`Salidas                              ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoSalidas).toFixed(2)}`, DatosStyle);
        //DatosSection.write(` `,DatosStyle);
        //DatosSection.write(`Efectivo                              ${this.state.dataPdf[0][0][0].Simbolo}${(this.state.MontoFinalEfectivoSistema).toFixed(2)}`, DatosStyle);
        
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, DatosSection.y, 76, DatosSection.y);

        const TotalEfectivoStyle = new Style(9, "normal", 1);
        const TotalEfectivoSection = new Section(
            doc,
            4,
            DatosSection.y + 1,
            TotalEfectivoStyle,
            DatosSection.width
        );
        TotalEfectivoSection.write(` `, TotalEfectivoStyle);
        TotalEfectivoSection.write(`EN CAJA                        ${this.state.dataPdf[0][0][0].Simbolo} ${(this.state.MontoFinalEfectivoSistema).toFixed(2)}`, TotalEfectivoStyle);

        doc.setDrawColor(0, 0, 0); 
        doc.line(4, TotalEfectivoSection.y, 76, TotalEfectivoSection.y);

        const MFisicoTitleStyle = new Style(10, "bold", 1);
        const MFisicoTitleSection = new Section(
            doc,
            24,
            TotalEfectivoSection.y + 4,
            MFisicoTitleStyle,
            TotalEfectivoSection.width
        );

        MFisicoTitleSection.write("   FISICO CAJA");

        doc.setDrawColor(0, 0, 0);
        doc.line(4, MFisicoTitleSection.y, 76, MFisicoTitleSection.y);

        const MFisicoStyle = new Style(9, "normal", 1);
        const MFisicoSection = new Section(
            doc,
            4,
            MFisicoTitleSection.y + 4,
            MFisicoStyle,
            MFisicoTitleSection.width
        );

        MFisicoSection.write(`Arqueo                                  ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalEfectivoFisico}`, MFisicoStyle);
        MFisicoSection.write(`T. Mastercard                       ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaMasterCardFisico}`, MFisicoStyle);
        MFisicoSection.write(`T. Visa                                  ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaVisaFisico}`, MFisicoStyle);
        MFisicoSection.write(`T. American                          ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaAmericanFisico}`, MFisicoStyle);
        MFisicoSection.write(`Otra Tarjeta                          ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalOtraTarjetaFisico}`, MFisicoStyle);

        doc.setDrawColor(0, 0, 0);
        doc.line(4, MFisicoSection.y, 76, MFisicoSection.y);

        const DiferenciaTitleStyle = new Style(10, "bold", 1);
        const DiferenciaTitleSection = new Section(
            doc,
            23,
            MFisicoSection.y + 4,
            DiferenciaTitleStyle,
            MFisicoSection.width
        );

        DiferenciaTitleSection.write("     DIFERENCIA ");
        DiferenciaTitleSection.write("SISTEMA - FISICO");
        doc.setDrawColor(0, 0, 0);
        doc.line(4, DiferenciaTitleSection.y, 76, DiferenciaTitleSection.y);

        const DiferenciaStyle = new Style(9, "normal", 1);
        const DiferenciaSection = new Section(
            doc,
            4,
            DiferenciaTitleSection.y + 4,
            DiferenciaStyle,
            DiferenciaTitleSection.width
        );

        DiferenciaSection.write(`Efectivo                                ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalEfectivoSistema - this.state.MontoFinalEfectivoFisico}`, DiferenciaStyle);
        DiferenciaSection.write(`T. Mastercard                       ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico}`, DiferenciaStyle);
        DiferenciaSection.write(`T. Visa                                  ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico}`, DiferenciaStyle);
        DiferenciaSection.write(`T. American                          ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico}`, DiferenciaStyle);
        DiferenciaSection.write(`Otra Tarjeta                          ${this.state.dataPdf[0][0][0].Simbolo} ${this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico}`, DiferenciaStyle);

        doc.setDrawColor(0, 0, 0);
        doc.line(4, DiferenciaSection.y, 76, DiferenciaSection.y);

        const CorrelativosTitleStyle = new Style(10, "bold", 1);
        const CorrelativosTitleSection = new Section(
            doc,
            20,
            DiferenciaSection.y + 4,
            CorrelativosTitleStyle,
            DiferenciaSection.width
        );

        CorrelativosTitleSection.write("   COMPROBANTES ");
        
        doc.setDrawColor(0, 0, 0);
        doc.line(4, CorrelativosTitleSection.y, 76, CorrelativosTitleSection.y);

        const CorrelativosStyle = new Style(9, "normal", 1);
        const CorrelativosSection = new Section(
            doc,
            4,
            CorrelativosTitleSection.y + 4,
            CorrelativosStyle,
            CorrelativosTitleSection.width
        );



        if(this.state.dataPdf[0][1].length != 0){
            this.state.dataPdf[0][1].map((obj) => {
              CorrelativosSection.write(`${obj.Descripcion}`, CorrelativosStyle);
              CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`, CorrelativosStyle);
            })
        }
        if(this.state.dataPdf[0][2].length != 0){
            this.state.dataPdf[0][2].map((obj) => {
                CorrelativosSection.write(`${obj.Descripcion}`, CorrelativosStyle);
                CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`, CorrelativosStyle);
              })
            }


        // const TotalEfectivo2Style = new Style(9, "normal", 1);
        // const TotalEfectivo2Section = new Section(
        //     doc,
        //     4,
        //     TotalEfectivoSection.y + 6,
        //     TotalEfectivo2Style,
        //     TotalEfectivoSection.width
        // );
        // TotalEfectivo2Section.write(`Firma`, TotalEfectivo2Style);
        // doc.setDrawColor(0, 0, 0);
        // doc.line(4, TotalEfectivo2Section.y + 4, 76, TotalEfectivo2Section.y + 4)
        // doc.line(4, TotalEfectivo2Section.y + 4.1, 76, TotalEfectivo2Section.y + 4.1)
        

        //Guardar el pdf
        doc.autoPrint(); //Imprimir
        window.open(doc.output("bloburl"), "_blank");

        doc.save(nombreArchivo+".pdf");
    }
    confirmacionSupervisor = () =>{
        //console.log("funcion ",this.state.SupEnMov)
        if(this.state.SupEnMov == 1)
            return (
                <div  className="row form-group col-12">                  
                <label className="col-2">Superv. </label>
                <input type="text" className="form-control col-2" name="SupervisorMov" value={this.state.SupervisorMov} placeholder="Usuario" onChange={this.handleChange}></input>
                <label className="col-3">Contraseña: </label>
                <input type="password" className="form-control col-3" name="PasswordMov" value={this.state.PasswordMov} placeholder="Contraseña" onChange={this.handleChange}></input>
                <div className="col-1"></div>
                <button className="btn btn-outline-primary col-1 fa fa-check-square" onClick={this.confirmaSupervisorMov}></button> {/* Si la contraseña del supervisor esta correcta, va a cambiar un estado para que se muestre el boton guardar */}
                <div className="col-10"></div>
                </div>
            )
        else {
            //Acá debe ir el que hacer cuando la empresa configura que el vendedor no puede realizar un movimiento sin la aprobacion del supervisor 
            
            // this.state.ConfirmacionMov = true;
            // return (
            //     <label className="col-12">No hay confirmación </label>
            // )
        }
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
                                    { !this.state.show && <button className="btn btn-outline-primary col-5" onClick={this.handleClickNuevo}>Aperturar</button> }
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
                                    handleChangeArqueo = {this.handleChangeArqueo}
                                    modalIsOpenCierre = {this.modalIsOpenCierre}
                                    handleClickNuevoCierre = {this.handleClickNuevoCierre}
                                    handleCloseModalCierre = {this.handleCloseModalCierre}
                                    CerrarTurno = {this.CerrarTurno}
                                    CalcularArqueo = {this.CalcularArqueo}
                                    confirmacionSupervisor = {this.confirmacionSupervisor}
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
            <ListMovimientos 
                state = {this.props.state}
            />
            </div>
            {/* formulario para registrar un movimiento */}
            <form onSubmit={this.props.addMovimientoCaja} className="col col-8">
                <div className="card cardEmpresas bg-light col-12">
                    <div className=" bg-primary text-white text-center card-header">Movimientos de Caja en Efectivo</div>
                        <div className="card-body col-12">
                            <div className="col-12">
                                <label className="col-2">Monto:</label>
                                <input className="col-2" name="Monto" onChange={this.props.handleChangeMonto} type="number" step="any" min="1" max="1000" value={this.props.state.Monto}></input>
                                <label className="col-3">Movimiento:</label>
                                <select required className="btn btn-outline-dark dropdown-toggle col-3" name="TipoMovimiento" onChange={this.props.handleChangeTipoMovimiento} value={this.props.state.TipoMovimiento} aria-haspopup="true" aria-expanded="false" >
                                    <option value="Seleccionar">Seleccionar</option>
                                    <option value="Entrada" >Entrada</option>
                                    <option value="Salida" >Salida</option>
                                </select>
                                <div className="row form-group col-12"></div> {/* Salto de linea antes de 'observacion' en el formulario 'Movimiento de Caja' */}
                                <div className="row form-group col-12">
                                    <label className="col-4">Observación:</label>
                                    <textarea className="form-control col-8" rows="4" onChange={this.props.handleChange} name="Observacion" value={this.props.state.Observacion}></textarea>
                                </div>
                                {/* CONFIRMACION SUPERVISOR - Se debe configurar la empresa o por permisos de roles de usuario */}
                                {this.props.confirmacionSupervisor()}
                                
                                
                                {/* Si es configurable, se debe cambiar la confirmacion de dos lineas de abajo */}
                                <div className="col-10"></div>
                                { this.props.state.ConfirmacionMov && <div align="right"><button className="btn btn-outline-primary far fa-save"> Guardar</button></div> }
                            </div>
                        </div>
                </div>
            </form>
                <div className="col-12"><br/></div>
                <div className="col-6"></div>
                <button className="btn btn-outline-danger col-2" onClick={this.props.handleClickNuevoCierre} >Cerrar Caja <i className="fas fa-window-close"></i></button> 
                <Modal
                    isOpen={this.props.state.modalIsOpenCierre} onClose={this.props.handleCloseModalCierre}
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
                                return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option> 
                            })}
                        </select>
                    </div>
                    {/* <div className="row form-group col-12">
                        <label className="col-5">Usuario: </label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-7" name="IdUsuario" onChange={this.props.handleChange} value={this.props.state.IdUsuario} aria-haspopup="true" aria-expanded="false" >{
                            this.props.state.dataU.Usuarios.map((obj) => {
                                return <option key={obj.IdUsuario} value={obj.IdUsuario}>{obj.Usuario}</option> 
                            })}
                        </select>
                    </div> */}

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
                <form onSubmit={this.props.CerrarTurno}>
                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                        <li className="nav-item">
                            <a className="nav-link active" id="pills-Montos-tab" data-toggle="pill" href="#pills-montos" role="tab" aria-controls="pills-montos" aria-selected="true">Ingreso de montos</a>
                        </li>
                        <li hidden={this.props.state.ArqueoShow} className="nav-item">
                            <a className="nav-link" id="pills-Arqueo-tab" data-toggle="pill" href="#pills-arqueo" role="tab" aria-controls="pills-arqueo" aria-selected="false">Arqueo de Caja</a>
                        </li>
                    </ul>
                    <div className="tab-content" id="pills-tabContent">
                    {/* Se va a mostrar el MONTO INICIAL, LOS MONTOS FINALES DEL SISTEMA y se va a ingresa MONTOS FISICOS, En una TABLA, para saber si cuadran */}
                    <div className="tab-pane fade show active" id="pills-montos" role="tabpanel" aria-labelledby="pills-Montos-tab">
                        <div className="row form-group col-12">
                            <div className="col-5"></div>
                                <label>Monto Apertura: {this.props.state.MontoInicial} </label> 
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white col-12">
                                    <tr>
                                        <th width="75%" text="center" align="center" scope="col">Tipo de monto</th>
                                        <th width="15%" scope="col" align="center">Monto Sistema</th>
                                        <th width="10%" scope="col" > Monto Físico</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td align="center"><img src={EfectivoLogo}/>Efectivo</td>
                                        <td align="center">{this.props.state.MontoFinalEfectivoSistema.toFixed(2)}</td>
                                        <td>
                                            <input disabled={!this.props.state.ArqueoShow} onChange={this.props.handleChange} type="number" placeholder="Monto Físico" name="MontoFinalEfectivoFisico" value={this.props.state.MontoFinalEfectivoFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={MasterCardLogo}/>Tarjeta MasterCard  </td>
                                        <td align="center">{this.props.state.MontoFinalTarjetaMasterCardSistema}</td>
                                        <td>
                                            <input onChange={this.props.handleChange} type="number" placeholder="MasterCard" name="MontoFinalTarjetaMasterCardFisico"  defaultValue={this.props.state.MontoFinalTarjetaMasterCardFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={VisaLogo}/>Tarjeta Visa </td>
                                        <td align="center">{this.props.state.MontoFinalTarjetaVisaSistema}</td>
                                        <td>
                                            <input onChange={this.props.handleChange} type="number" placeholder="Visa" name="MontoFinalTarjetaVisaFisico"  defaultValue={this.props.state.MontoFinalTarjetaVisaFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={AmericanLogo}/>Tarjeta American Express </td>
                                        <td align="center">{this.props.state.MontoFinalTarjetaAmericanSistema}</td>
                                        <td>
                                            <input onChange={this.props.handleChange} type="number" placeholder="American Express" name="MontoFinalTarjetaAmericanFisico"  defaultValue={this.props.state.MontoFinalTarjetaAmericanFisico}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={otrasTarjetas}/>Otra Tarjeta </td>
                                        <td align="center">{this.props.state.MontoFinalOtraTarjetaSistema}</td>
                                        <td>
                                            <input onChange={this.props.handleChange} type="number" placeholder="Otra Tarjeta" name="MontoFinalOtraTarjetaFisico"  defaultValue={this.props.state.MontoFinalOtraTarjetaFisico}></input>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>  
                            <div className="col-3"></div>
                            <label>Monto Final Total Sistema:  {(parseFloat(this.props.state.MontoFinalTotal)).toFixed(2)} </label> 
                            <div className="col-3"></div>
                                <label>Monto Final Total Físico:  {( parseFloat(this.props.state.MontoFinalEfectivoFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaMasterCardFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaVisaFisico) +
                                                            parseFloat(this.props.state.MontoFinalTarjetaAmericanFisico) +
                                                            parseFloat(this.props.state.MontoFinalOtraTarjetaFisico)).toFixed(2)} </label>      
                            <div className="col-3"></div>
                            <div className="row form-group col-12">
                                <div className="col-6"></div>
                                <button className="btn btn-outline-primary fas fa-arrow-alt-circle-up" type="submit"> Cerrar Caja</button>        
                            </div>
                            
                        </div>
                    </div>
                    
                    {/* Aqui va el arqueo de caja, donde se van a colocar la cantidad de cada moneda/billete */}
                    <div  className="tab-pane fade" id="pills-arqueo" role="tabpanel" aria-labelledby="pills-Arqueo-tab">
                        <div className="row form-group col-12">
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white col-12">
                                    <tr>
                                        <th width="40%" text="center" align="center" scope="col">Billete</th>
                                        <th width="10%" scope="col" align="center">Cantidad</th>
                                        <th width="40%" text="center" align="center" scope="col">Monedas</th>
                                        <th width="10%" scope="col" align="center">Cantidad</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td align="center"><img src={Doscientos}/></td>
                                        <td align="center">
                                            <input placeholder="Billetes de S/200" type="number" name="billetes200" defaultValue={this.props.state.billetes200} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={Cinco}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/5" type="number" name="monedas5" defaultValue={this.props.state.monedas5} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Cien}/></td>
                                        <td align="center">
                                            <input placeholder="Billetes de S/100" type="number" name="billetes100" defaultValue={this.props.state.billetes100} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={Dos}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/2"type="number" name="monedas2" defaultValue={this.props.state.monedas2} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Cincuenta}/></td>
                                        <td align="center">
                                            <input placeholder="Billetes de S/50" type="number" name="billetes50" defaultValue={this.props.state.billetes50} onChange={this.props.handleChangeArqueo}  min={0} ></input>
                                        </td>
                                        <td align="center"><img src={Uno}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/1"type="number" name="monedas1" defaultValue={this.props.state.monedas1} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Veinte}/></td>
                                        <td align="center">
                                            <input placeholder="Billetes de S/20" type="number" name="billetes20" defaultValue={this.props.state.billetes20} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                        <td align="center"><img src={CincuentaM}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/0.50" type="number" name="monedas05" defaultValue={this.props.state.monedas05} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"><img src={Diez}/></td>
                                        <td align="center"> 
                                            <input placeholder="Billetes de S/10" type="number" name="billetes10" defaultValue={this.props.state.billetes10} onChange={this.props.handleChangeArqueo} min={0}></input>
                                        </td>
                                        <td align="center"><img src={VeinteM}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/0.20" type="number" name="monedas02" defaultValue={this.props.state.monedas02} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="center"></td>
                                        <td align="center"></td>
                                        <td align="center"><img src={DiezM}/></td>
                                        <td align="center">
                                            <input placeholder="Monedas de S/0.10" type="number" name="monedas01" defaultValue={this.props.state.monedas01} onChange={this.props.handleChangeArqueo}  min={0}></input>
                                        </td>
                                    </tr>
                                </tbody>
                            </table> 
                            <div className="row form-group col-12">
                                <div className="col-6"></div>
                                <button className="btn btn-outline-primary fas fa-arrow-alt-circle-up" onClick={this.props.CalcularArqueo}> Calcular</button>
                            </div>
                        </div> 
                    </div>  
                </div>
            </form>
            </React.Fragment>
        )
    }
}

export default AperturarTurnosMovcaja;