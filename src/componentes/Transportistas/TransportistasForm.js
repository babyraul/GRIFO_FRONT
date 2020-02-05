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
                <select id="Categoria" required className="btn btn-outline-dark dropdown-toggle col-3" name="Categoria" onChange={this.props.handleChangeUnicos} value={this.props.state.Categoria} aria-haspopup="true" aria-expanded="false" >
                            <option value="A-I" defaultValue>A-I</option>
                            <option value="A-IIa" >A-IIa</option>
                            <option value="A-IIb">A-IIb</option>
                            <option value="A-IIIa">A-IIIa</option>
                            <option value="A-IIIb">A-IIIb</option>
                            <option value="A-IIIc">A-IIIc</option>
                            <option value="B-I">B-I</option>
                            <option value="B-IIa">B-IIa</option>
                            <option value="B-IIb">B-IIb</option>
                            <option value="B-IIc">B-IIc</option>
                        </select>
                
            </div>
            
                                
        </React.Fragment>
    )
    
}

}

export default TransportistasForm;