import React from 'react';
import '../styles/Empleados.css';
import {notificationDarDeAlta,notificationDarDeBaja,notificationSuspender} from './EmpleadosNotify'
import { confirmAlert } from 'react-confirm-alert'; 

//cambios de estado
function SuspenderEmpleado(IdEmpleado,Nombres,Apellidos,history){
    confirmAlert({
        title: `¿Suspender a: ${Nombres} ${Apellidos}?`,
        message: '(Luego se podrá darle de alta nuevamente o dar de baja definitivamente)',
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationSuspender()
                fetch(`/api/empleados/SuspenderEmpleado/${IdEmpleado}`)
                history.push('/empleados')
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

function DarBajaEmpleado(IdEmpleado,Nombres,Apellidos,history){
    confirmAlert({
        title: `¿Dar de baja definitivamente a: ${Nombres} ${Apellidos}?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeBaja()
                fetch(`/api/empleados/BajaEmpleado/${IdEmpleado}`)
                history.push('/empleados')
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

function DarAltaEmpleado(IdEmpleado,Nombres,Apellidos,history){
    confirmAlert({
        title: `¿Dar de Alta a: ${Nombres} ${Apellidos}?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeAlta()
                fetch(`/api/empleados/AltaEmpleado/${IdEmpleado}`)
                history.push('/empleados')
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

//botones de cambio de estado
export function CambiarEstadoEmpleado(Estado,IdEmpleado,Nombres,Apellidos,history) {
    switch(Estado){
        case 'suspendido': return(
            <React.Fragment>

                <button className="btn btn-success ml-2 mr-2" onClick={()=>
                    DarAltaEmpleado(IdEmpleado,
                        Nombres,Apellidos,history)}>Dar de Alta
                        <i className="ml-1 fa fa-user-plus"></i>
                </button>

                <button className="btn btn-danger" onClick={()=>
                    DarBajaEmpleado(IdEmpleado,
                        Nombres,Apellidos,history)}>Dar de Baja
                        <i className="ml-1 fa fa-user-times"></i>
                </button>
 
            </React.Fragment>
        )
        case 'inactivo':return(
            <React.Fragment>

                <button className="btn btn-success ml-2 mr-2" onClick={()=>
                    DarAltaEmpleado(IdEmpleado,
                        Nombres,Apellidos,history)}>Dar de Alta
                        <i className="ml-1 fa fa-user-plus"></i>
                </button>

            </React.Fragment>
        )
        default:return(
            <React.Fragment>

                <button className="btn btn-warning ml-2 mr-2" onClick={()=>
                    SuspenderEmpleado(IdEmpleado,
                        Nombres,Apellidos,history)}>Suspender
                        <i className="ml-1 fa fa-lock"></i>
                </button>

                <button className="btn btn-danger" onClick={()=>
                    DarBajaEmpleado(IdEmpleado,
                    Nombres,Apellidos,history)}>Dar de Baja
                    <i className="ml-1 fa fa-user-times"></i>
                </button>

            </React.Fragment>
        )
    }
}