import React from 'react';
import './styles/Empleados.css';
import {notificationDarDeAlta,notificationDarDeBaja,notificationSuspender} from './EmpleadosNotify'

//cambios de estado
function SuspenderEmpleado(IdEmpleado,Nombres,Apellidos){
    if (window.confirm(`¿Suspender a: ${Nombres} ${Apellidos}?`)){
        notificationSuspender()
        fetch(`/api/empleados/SuspenderEmpleado/${IdEmpleado}`)
        setTimeout(()=>window.location.href = "/empleados",2000)
    }
    
}

function DarBajaEmpleado(IdEmpleado,Nombres,Apellidos){
    if (window.confirm(`¿Dar de Baja a: ${Nombres} ${Apellidos}?`)) {
        notificationDarDeBaja()
        fetch(`/api/empleados/BajaEmpleado/${IdEmpleado}`)
        setTimeout(()=>window.location.href = "/empleados",2000)
    }
    
}

function DarAltaEmpleado(IdEmpleado,Nombres,Apellidos){
    if (window.confirm(`¿Dar de Alta a: ${Nombres} ${Apellidos}?`)){
        notificationDarDeAlta()
        fetch(`/api/empleados/AltaEmpleado/${IdEmpleado}`)
        setTimeout(()=>window.location.href = "/empleados",2000)
    }
}

//botones de cambio de estado
export function CambiarEstadoEmpleado(Estado,IdEmpleado,Nombres,Apellidos) {
    switch(Estado){
        case 'suspendido': return(
            <React.Fragment>
                <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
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
                <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
                    DarAltaEmpleado(IdEmpleado,
                        Nombres,Apellidos)}>Dar de Alta
                </button>
            </React.Fragment>
        )
        default:return(
            <React.Fragment>
            <button className="btn btn-primary btnsEmpleado mr-4 mb-2" onClick={()=>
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