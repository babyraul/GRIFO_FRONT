import React from "react";
//React-Table
import ReactTable from "react-table";
import "react-table/react-table.css"
import {Link} from 'react-router-dom';

//Modales
import Modal from "../../componentes/Modal.js";
import EmpresasConfig from "../../componentes/EmpresasConfig.js"


function listEmpresas (data, onClick){
    return data.map(empresa=>{
        return(
            <tr key={empresa.ID}>
                <td>{empresa.Ruc}</td>
                <td>{empresa.RazonSocial}</td>
                <td>{empresa.Direccion}</td>
                <td>{empresa.Telefono}</td>
                <td>{empresa.Ubigeo}</td>
                <td>{empresa.NombreComercial}</td>
                <td>{empresa.Sector}</td>
                <td>{empresa.Retenedor}</td>
                <td>{empresa.Percepcion}</td>
                <td>{empresa.Plan}</td>
                <td>
                    <Link className="badge badge-light" to={"/empresas/edit/"+empresa.ID}> 
                        Informacion
                    </Link><br></br>
                    {/* Modales */}
                         
                        <button type="button" className="badge badge-light" onClick={onClick(empresa.ID)}>
                            Funcionalidad
                        </button>
                         <br></br>
                    {/* Fin Modales */}

                    {/* <a className="badge badge-light" href={"/empresas/config/"+empresa.ID}> 
                        Funcionalidad
                    </a> */}

                    
                    <a className="badge badge-light" href={"/empresas/configFacEl/"+empresa.ID}> 
                        F. Electronica
                    </a><br></br>
                </td>
                {/* <td>{this.props.EstadoEmpresa(empresa.Estado, empresa.ID, empresa.RazonSocial)}</td> */}
                </tr>
            )
        });
}

class EmpresasTablaList extends React.Component {
    render() {
      return (
        <React.Fragment>
            {/* Inicio react table */}
            
                

            {/* Fin react table */}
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
                        {/* <th scope="col">Acción</th> */}
                    </tr>
                </thead>
                <tbody>
                    {listEmpresas(this.props.empresasFiltradas, this.props.handleOnClick)}
                </tbody>
            </table>
          </div>
          <Modal
            isOpen={this.props.statusModal}
            onClose={this.props.handleOnCloseModal}
            handleKeyUp={this.props.handleKeyUp}
            >
            <EmpresasConfig
            ID = {this.props.ID}
            
            />

        </Modal>
        </React.Fragment>
      );
    }
  }
  export default EmpresasTablaList;
  