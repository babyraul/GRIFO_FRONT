import React from "react";
import { BotonAddCliente, BotonSearchCliente } from "../Plantillas/Botones";

class BuscarClientePorDoc extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div className="preventa__cliente">
            {/* <button
              className="btn btn-outline-primary mr-2"
              onClick={this.props.handleClickNuevo}
              title="Nuevo Cliente"
            >
              <i className="fa fa-user-plus" title="Nuevo Cliente"></i>
            </button> */}
            
            <BotonAddCliente
              onClick={this.props.handleClickNuevo}
              title="Nuevo Cliente"
            />
            <BotonSearchCliente
              className="ml-2 mr-2"
              onClick={this.props.handleClickBuscar}
              title="Buscar Cliente en la lista"
            />
              <input
                className="DocClientePreventa mr-2"
                name="Documento"
                onChange={this.props.DocChange}
                type="text"
                value={this.props.Documento}
                placeholder="DNI/RUC"
                required
                onFocus={(e) => this.props.setActiveInputDoc(e,"Documento")}
              />
              <input
                className="inputAlias"
                name="Alias"
                onChange={this.props.AliasChange}
                type="text"
                value={this.props.Alias}
                placeholder="Alias (opcional)"
              />
            {/* <button title="mostrar/ocultar Teclado Numerico"
              className="btn btn-outline-primary ml-2"
              data-toggle="collapse"
              data-target="#collapseTecladoNumeros"
              aria-expanded="false"
              aria-controls="collapseTecladoNumeros">
              <i
                className="fa fa-calculator"
                title="mostrar/ocultar Teclado Numerico"
              ></i>  
            </button> */}
        </div>
        <div className="preventa__cliente2">
        { 
          (this.props.dataCliente.IdTipoDocumento)?
          (
            (this.props.dataCliente.IdTipoDocumento===1 || this.props.dataCliente.IdTipoDocumento===7) ? 
            this.props.dataCliente.ApellidoPaterno
            .concat(` ${this.props.dataCliente.ApellidoMaterno} ${this.props.dataCliente.PrimerNombre}`)
            : this.props.dataCliente.RazonSocial 
          )
          :"CLIENTE NO REGISTRADO"
        }
        </div>
      </React.Fragment>
    );
  }
}

export default BuscarClientePorDoc;
