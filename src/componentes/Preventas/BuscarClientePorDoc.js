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
                placeholder={this.props.placeholder || "Alias (opcional)"}
              />

        </div>

      </React.Fragment>
    );
  }
}

export default BuscarClientePorDoc;
