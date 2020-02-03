import React from 'react';


class TransportistasForm extends React.Component{

    render(){
    return(
        <React.Fragment>
            {/*  */}
            {/* Placa y modelo */}
            <div className="row form-group col-12">
                <label className="col-2" >Placa</label> 
                <input required
                    name="Placa" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    value={this.props.state.Placa}
                    onChange={this.props.handleChangeUnicos}
                />
                <label className="col-2" >Modelo</label> 
                <input required
                    name="Modelo" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    value={this.props.state.Modelo}
                    onChange={this.props.handleChangeUnicos}
                />
            </div>
            {/* Fechas de Revision y vencimiento de soat */}
            <div className="row form-group col-12">
                <label className="col-2" >Fecha de Revisión Técnica</label> 
                <input required
                    name="FechaRevisionTecnica" 
                    className="empresa_input form-control col-3" 
                    type="date"
                    value={this.props.state.FechaRevisionTecnica}
                    onChange={this.props.handleChangeUnicos}
                />
                <label className="col-2" >Fecha SOAT</label> 
                <input required
                    name="FechaSOAT" 
                    className="empresa_input form-control col-3" 
                    type="date"
                    value={this.props.state.FechaSOAT}
                    onChange={this.props.handleChangeUnicos}
                />
            </div>
            {/* Descripcion del Motivo de translado */}
            <div className="row form-group col-12">
                <label className="col-2" >Empresa Soat</label> 
                <input required
                    name="EmpresaSOAT" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    onChange={this.props.handleChangeUnicos}
                    value={this.props.state.EmpresaSOAT} 
                />
                <label className="col-2" >Numero Soat</label> 
                <input required
                    name="NumeroSOAT" 
                    className="empresa_input form-control col-3" 
                    type="text"
                    onChange={this.props.handleChangeUnicos} 
                    value={this.props.state.NumeroSOAT} 
                />
            </div>
                                
        </React.Fragment>
    )
    
}

}

export default TransportistasForm;