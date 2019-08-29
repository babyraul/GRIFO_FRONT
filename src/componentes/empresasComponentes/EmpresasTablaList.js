import React from "react";
import { Link } from "react-router-dom";

class EmpresasTablaList extends React.Component {

    render() {
      return (
        <React.Fragment>
          
          <div id="table" >
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white">
                                    <tr>
                                        <th scope="col">Ruc</th>
                                        <th scope="col">Razón Social</th>
                                        <th scope="col">Dirección</th>
                                        <th scope="col">Teléfono</th>
                                        <th scope="col">Ubigeo</th>
                                        <th scope="col">Nombre Comercial</th>
                                        <th scope="col">Sector</th>
                                        <th scope="col">Agente Retenedor</th>
                                        <th scope="col">Agente Perceptor</th>
                                        <th scope="col">Tipo Plan Sunat</th>
                                        <th scope="col">Editar</th>
                                        <th scope="col">Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        this.props.empresasFiltradas.map((obj)=>{
                                            return(
                                                <tr key={obj.ID}>
                                                    <td>{obj.Ruc}</td>
                                                    <td>{obj.RazonSocial}</td>
                                                    <td>{obj.Direccion}</td>
                                                    <td>{obj.Telefono}</td>
                                                    <td>{obj.Ubigeo}</td>
                                                    <td>{obj.NombreComercial}</td>
                                                    <td>{obj.Sector}</td>
                                                    <td>{obj.Retenedor}</td>
                                                    <td>{obj.Percepcion}</td>
                                                    <td>{obj.Plan}</td>
                                                    <td>
                                                        <a className="badge badge-light" href={"/empresas/edit/"+obj.ID}> 
                                                        Informacion
                                                        </a><br></br>
                                                        <a className="badge badge-light" href={"/empresas/config/"+obj.ID}> 
                                                        Funcionalidad
                                                        </a><br></br>
                                                        <a className="badge badge-light" href={"/empresas/configFacEl/"+obj.ID}> 
                                                        F. Electronica
                                                        </a>
                                                        <br></br>
                                                    </td>
                                                    <td>{this.props.EstadoEmpresa(obj.Estado,
                                                            obj.ID, obj.RazonSocial)}</td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                            </div>

        </React.Fragment>
      );
    }
  }
  export default EmpresasTablaList;
  