import React from "react";

class BuscarClientePorDoc extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div>Datos del Cliente: </div>
        <input
          className="mb-1 DocClientePreventa"
          name="Documento"
          onChange={this.props.DocChange}
          type="text"
          value={this.props.Documento}
          placeholder="DNI/RUC"
          required
          onFocus={() => this.props.setActiveInputDoc("Documento")}
        />
        <button
            className="btn btn-primary ml-1"
            onClick={this.props.handleClickNuevo}
            title="Nuevo Cliente"
          >
            <i className="fa fa-plus" title="Nuevo Cliente"></i>
        </button>
        <div>{this.props.dataCliente.RazonSocial}</div>
        <div className="mt-1">
          <input
            name="Alias"
            onChange={this.props.AliasChange}
            type="text"
            value={this.props.Alias}
            placeholder="Alias (opcional)"
          />
        </div>
        <div className="mb-1 mt-1">
          {/* <button
            onClick={() => this.props.TraerClientePorDoc(this.props.Documento)}
            className="btn btn-success"
            title="Traer Datos por DNI (Puede demorar)"
          >
            <i
              className="fa fa-search"
              title="Traer Datos por DNI (Puede demorar)"
            ></i>
          </button> */}
          <i
            className="ml-1 fa fa-edit"
            title="mostrar/ocultar opciones"
            data-toggle="collapse"
            data-target="#collapseExample"
            aria-expanded="false"
            aria-controls="collapseExample"
          ></i>
          <i
            className="ml-1 fa fa-calculator"
            title="mostrar/ocultar Teclado Numerico"
            data-toggle="collapse"
            data-target="#collapseTecladoNumeros"
            aria-expanded="false"
            aria-controls="collapseTecladoNumeros"
          ></i>
        </div>
      </React.Fragment>
    );
  }
}

export default BuscarClientePorDoc;
