import React from "react";
import { BotonAddCliente, BotonSearchCliente, BotonCancelar } from "../Plantillas/Botones";

class BuscarClientePorDoc extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div className="preventa__cliente mt-1">
            <BotonCancelar 
                onClick={this.props.goBack}
                className="mr-2"
            />
            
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
