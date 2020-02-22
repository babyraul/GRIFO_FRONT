import React from 'react';


class VehiculosForm extends React.Component{

    render(){
    return(
        <React.Fragment>
            {/*  */}
            {/* Placa y modelo */}
            <div className="almacenDiv">
                <b className="ml-4" >Placa</b> 
                <div className="input__Almacen">
                    <input required
                        name="Placa" 
                        className="input__linea" 
                        type="text"
                        value={this.props.state.Placa}
                        onChange={this.props.handleChangeUnicos}
                    />
                </div>
            </div>
            <div className="almacenDiv">
                <b className="ml-4" >Modelo</b> 
                <div className="input__Almacen">
                    <input required
                        name="Modelo" 
                        className="input__linea" 
                        type="text"
                        value={this.props.state.Modelo}
                        onChange={this.props.handleChangeUnicos}
                    />
                </div>
            </div>
            {/* Fechas de Revision y vencimiento de soat */}
            <div className="almacenDiv">
                <b className="ml-4" >Fecha de Revisión Técnica</b> 
                <div className="input__Almacen">
                    <input required
                        name="FechaRevisionTecnica" 
                        className="input__linea" 
                        type="date"
                        value={this.props.state.FechaRevisionTecnica}
                        onChange={this.props.handleChangeUnicos}
                    />
                </div>
            </div>
            <div className="almacenDiv">
                <b className="ml-4" >Fecha SOAT</b> 
                <div className="input__Almacen">
                    <input required
                        name="FechaSOAT" 
                        className="input__linea" 
                        type="date"
                        value={this.props.state.FechaSOAT}
                        onChange={this.props.handleChangeUnicos}
                    />
                </div>
            </div>
            {/* Descripcion del Motivo de translado */}
            <div className="almacenDiv">
                <b className="ml-4" >Empresa Soat</b> 
                <div className="input__Almacen">
                    <input required
                        name="EmpresaSOAT" 
                        className="input__linea" 
                        type="text"
                        onChange={this.props.handleChangeUnicos}
                        value={this.props.state.EmpresaSOAT} 
                    />
                </div>
            </div>
            <div className="almacenDiv">
                <b className="ml-4" >Numero Soat</b> 
                <div className="input__Almacen">
                    <input required
                        name="NumeroSOAT" 
                        className="input__linea" 
                        type="text"
                        onChange={this.props.handleChangeUnicos} 
                        value={this.props.state.NumeroSOAT} 
                    />
                </div>
            </div>
                                
        </React.Fragment>
    )
    
}

}

export default VehiculosForm;