import React from 'react';
import '../styles/Empleados.css';
import {notificationDarDeAlta,notificationDarDeBaja} from './SucursalNotify'
import { confirmAlert } from 'react-confirm-alert'; 

function DarBajaSede(IdSucursal,Nombre,history){
    confirmAlert({
        title: `¿Dar de baja definitivamente a la sede: "${Nombre}"?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeBaja()
                fetch(`/api/sucursales/SucursalDelete/${IdSucursal}`)
                history.push('/sucursales')
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

function DarAltaSede(IdSucursal,Nombre,history){
    confirmAlert({
        title: `¿Dar de Alta a la sede: "${Nombre}"?`,
        buttons: [
          {
            label: 'Sí',
            onClick:()=>{
                notificationDarDeAlta()
                fetch(`/api/sucursales/SucursalAlta/${IdSucursal}`)
                history.push('/sucursales')
            }
          },
          {
            label: 'No'
          }
        ]
      })
}

export function CambiarEstadoSede(Estado,IdSucursal,Nombre,history) {
    switch(Estado){
        case 'Inactivo':return(
            <React.Fragment>
              <div align="center">
                <button className="btn btn-primary btnsEmpleado ml-4 mr-4 mb-2" onClick={()=>
                    DarAltaSede(IdSucursal,
                        Nombre,history)}>Dar de Alta
                </button>
              </div>  
            </React.Fragment>
        )
        default:return(
            <React.Fragment>
              <div align="center">
                <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
                    DarBajaSede(IdSucursal,
                        Nombre,history)}>Dar de Baja
                </button>
              </div>
            </React.Fragment>
        )
    }
}