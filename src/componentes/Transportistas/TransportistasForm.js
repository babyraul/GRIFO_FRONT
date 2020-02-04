import React from 'react';
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";

class TransportistasForm extends React.Component{

    render(){
    return(
        <React.Fragment>
            {/*  */}
            {/* Empleado y Categoria */}
                <div className="row form-group col-12">
                    <div className="row form-group col-12">
                        <label className="col-3 " ></label> 
                        <SelectSearch
                            name="IdEmpleado"
                            value={this.props.state.IdEmpleado}
                            onChange={(e)=>this.props.handleEmpleadoChange(e)}
                            options={this.props.ListaEmpleados(this.props.state.dataEmpleados)}
                            className="select-search-box"
                            placeholder="Seleccionar Empleado"
                            required
                        />
                    </div>
                </div>
           
            {/* Numero Licencia y Estado */}
            <div className="row form-group col-12">
                <label className="col-2" >Numero Licencia</label> 
                <input required
                    name="NumeroLicencia" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    value={this.props.state.NumeroLicencia}
                    onChange={this.props.handleChangeUnicos}
                />
                <label className="col-2" >Categoria</label> 
                <input required
                    name="Categoria" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    value={this.props.state.Categoria}
                    onChange={this.props.handleChangeUnicos}
                />
                
            </div>
            
                                
        </React.Fragment>
    )
    
}

}

export default TransportistasForm;