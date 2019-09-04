import React from "react";
import '../styles/tabla.css';

class EmpresasFuncionalidadTabla extends React.Component {
    
    render(){
        return (
            <table className="table table-hover">
                <thead className="text-center bg-dark text-white col-12">
                    <tr>
                        <th scope="col"> Configuracion</th>
                        <th scope="col" align="center"> Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        this.props.state.configFiltrada.map((obj)=>{
                            return(
                                <tr key={obj.IdDetalleConfiguracionEmpresa}>
                                    <td>{obj.Configuracion}</td>
                                    <td align="center"><input type="checkbox" defaultChecked={obj.Estado} onChange={this.props.handleChangeCheckBox} name={obj.Configuracion} value={obj.IdDetalleConfiguracionEmpresa}/></td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        );
    }
}
export default EmpresasFuncionalidadTabla;