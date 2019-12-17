import React from "react";

class BuscarClientePorDoc extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div className="mb-2">Datos del Cliente: 
          <button
            className="btn btn-outline-primary ml-1"
            onClick={this.props.handleClickNuevo}
            title="Nuevo Cliente"
          >
            <i className="fa fa-user-plus" title="Nuevo Cliente"></i>
          </button>
          <button title="mostrar/ocultar Teclado Numerico"
            className="btn btn-outline-primary ml-2"
            data-toggle="collapse"
            data-target="#collapseTecladoNumeros"
            aria-expanded="false"
            aria-controls="collapseTecladoNumeros">
            <i
              className="fa fa-calculator"
              title="mostrar/ocultar Teclado Numerico"
            ></i>  
          </button>
        </div>
        <input
          className="mb-1 DocClientePreventa"
          name="Documento"
          onChange={this.props.DocChange}
          type="text"
          value={this.props.Documento}
          placeholder="DNI/RUC"
          required
          onFocus={() => this.props.setActiveInputDoc("Documento")}
        />{ (this.props.dataCliente.IdTipoDocumento===1) ? 
            this.props.dataCliente.ApellidoPaterno
              .concat(` ${this.props.dataCliente.ApellidoMaterno} ${this.props.dataCliente.PrimerNombre}`)
            : this.props.dataCliente.RazonSocial }
        
        <div className="mt-1">
          <input
            className="inputAlias"
            name="Alias"
            onChange={this.props.AliasChange}
            type="text"
            value={this.props.Alias}
            placeholder="Alias (opcional)"
          />
        </div>
      </React.Fragment>
    );
  }
}

export default BuscarClientePorDoc;
