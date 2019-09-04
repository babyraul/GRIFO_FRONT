import React from "react";

class EmpresasAddFormDatosSunat extends React.Component {
    render(){
        return (
            <div className="tab-pane fade show active" id="pills-sunat" role="tabpanel" aria-labelledby="pills-sunat-tab">
            <div className="row form-group col-12">
                <label className="col-3" >Ruc</label> 
                <input required
                    name="Ruc" 
                    className="form-control col-6" 
                    onChange={this.props.handleChange} 
                    type="text" 
                    autoFocus/>
                <button type="submit" className="col-2 ml-5" onClick={this.props.handleSubmitRUC}>
                    SUNAT
                </button>
                <div className="labelValidEmpresa">
                    {this.props.state.Errores.Ruc.length > 0 && (<span>{this.props.state.Errores.Ruc}</span>)}
                </div>
            </div>

            <div className="row form-group col-12">
                <label className="col-3" >Razón Social  </label>
                <input required
                    name="RazonSocial" 
                    className="form-control col-9" 
                    onChange={this.props.handleChange} 
                    value={this.props.state.RazonSocial}
                    disabled
                    type="text"/>
                <div className="labelValidEmpresa">
                    {this.props.state.Errores.RazonSocial.length > 0 && (
                    <span>{this.props.state.Errores.RazonSocial}</span>
                    )}
                </div>
            </div>
                
            <div className="row form-group col-12 ">
                <label className="col-3" >Domicilio Fiscal</label>
                <input  required 
                    name="Direccion" 
                    className="form-control col-9" 
                    onChange={this.props.handleChange} 
                    value={this.props.state.Direccion}
                    disabled
                    type="text"/>
                <div className="labelValidEmpresa">
                    {this.props.state.Errores.Direccion.length > 0 && (
                        <span>{this.props.state.Errores.Direccion}</span>
                    )}
                </div>
            </div>

                <div className="row form-group col-12 ">
                    <label className="col-3">Nombre Comercial</label>
                    <input 
                        required
                        className="form-control col-3" 
                        name="NombreComercial" 
                        value={this.props.state.NombreComercial}
                        onChange={this.props.handleChange} 
                        disabled
                        type="text"/>
                    <label className="col-3">Fecha de Inscripción </label>
                    <input required name="FechaDeInscripcion" disabled className="form-control col-3" value={this.props.state.FechaDeInscripcion} type="date"  />
                </div>
                
                <div className="row form-group col-12 ">
                    <label className="col-3">Condición del Contribuyente </label>
                    <input required name="ContribuyenteCondicion" disabled className="form-control col-3" value={this.props.state.ContribuyenteCondicion} type="text" />
                    <label className="col-3">Estado del Contribuyente </label>
                    <input required name="ContribuyenteCondicion" disabled className="form-control col-3" value={this.props.state.ContribuyenteEstado} type="text" />
                </div>      
                <div className="row form-group col-12 ">
                    <label className="col-3">Sistema de Contabilidad </label>
                    <input required name="SistemaContabilidad" disabled className="form-control col-3" value={this.props.state.SistemaContabilidad} type="text" />
                    <label className="col-3">Sistema de Emisión </label>
                    <input required name="SistemaEmision" disabled className="form-control col-3" value={this.props.state.SistemaEmision} type="text" />
                </div> 
            </div>
        );
    }
}
export default EmpresasAddFormDatosSunat;