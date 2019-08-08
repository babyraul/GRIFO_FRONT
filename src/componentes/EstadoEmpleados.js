import React from 'react';
import './styles/Empleados.css';
import {notificationDarDeAlta,notificationDarDeBaja,notificationSuspender} from './EmpleadosNotify'
import { confirmAlert } from 'react-confirm-alert'; 

//cambios de estado
function SuspenderEmpleado(IdEmpleado,Nombres,Apellidos){
    confirmAlert({
        title: `¿Suspender a: ${Nombres} ${Apellidos}?`,
        message: '(Luego se podrá darle de alta nuevamente o dar de baja definitivamente)',
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationSuspender()
                fetch(`/api/empleados/SuspenderEmpleado/${IdEmpleado}`)
                setTimeout(()=>window.location.href = "/empleados",2000)
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

function DarBajaEmpleado(IdEmpleado,Nombres,Apellidos){
    confirmAlert({
        title: `¿Dar de baja definitivamente a: ${Nombres} ${Apellidos}?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeBaja()
                fetch(`/api/empleados/BajaEmpleado/${IdEmpleado}`)
                setTimeout(()=>window.location.href = "/empleados",2000)
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

function DarAltaEmpleado(IdEmpleado,Nombres,Apellidos){
    confirmAlert({
        title: `¿Dar de Alta a: ${Nombres} ${Apellidos}?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeAlta()
                fetch(`/api/empleados/AltaEmpleado/${IdEmpleado}`)
                setTimeout(()=>window.location.href = "/empleados",2000)
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

//botones de cambio de estado
export function CambiarEstadoEmpleado(Estado,IdEmpleado,Nombres,Apellidos) {
    switch(Estado){
        case 'suspendido': return(
            <React.Fragment>
                <button className="btn btn-primary btnsEmpleado ml-4 mr-4 mb-2" onClick={()=>
                    DarAltaEmpleado(IdEmpleado,
                        Nombres,Apellidos)}>Dar de Alta
                </button>

                <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
                    DarBajaEmpleado(IdEmpleado,
                        Nombres,Apellidos)}>Dar de Baja
                </button>
            </React.Fragment>
        )
        case 'inactivo':return(
            <React.Fragment>
                <button className="btn btn-primary btnsEmpleado ml-4 mr-4 mb-2" onClick={()=>
                    DarAltaEmpleado(IdEmpleado,
                        Nombres,Apellidos)}>Dar de Alta
                </button>
            </React.Fragment>
        )
        default:return(
            <React.Fragment>
            <button className="btn btn-primary btnsEmpleado ml-4 mr-4 mb-2" onClick={()=>
                SuspenderEmpleado(IdEmpleado,
                    Nombres,Apellidos)}>Suspender
            </button>

            <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
                DarBajaEmpleado(IdEmpleado,
                Nombres,Apellidos)}>Dar de Baja
            </button>
            </React.Fragment>
        )
    }
}