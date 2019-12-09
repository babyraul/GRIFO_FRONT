import React from "react";

class BuscarClientePorDoc extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div className="mb-2">Datos del Cliente: 
          <button
            className="btn btn-primary btn-sm ml-1"
            onClick={this.props.handleClickNuevo}
            title="Nuevo Cliente"
          >
            <i className="fa fa-plus" title="Nuevo Cliente"></i>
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
        />{this.props.dataCliente.RazonSocial}
        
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
        {/* <div className="mb-1 mt-1"> */}
          {/* <button title="mostrar/ocultar opciones"
            className="btn btn-primary mr-1"
            data-toggle="collapse"
            data-target="#collapseExample"
            aria-expanded="false"
            aria-controls="collapseExample">
            <i
              className="fa fa-edit"
              title="mostrar/ocultar opciones"
            ></i>  
          </button> */}
          {/* <button title="mostrar/ocultar Teclado Numerico"
            className="btn btn-primary mr-1"
            data-toggle="collapse"
            data-target="#collapseTecladoNumeros"
            aria-expanded="false"
            aria-controls="collapseTecladoNumeros">
            <i
              className="fa fa-calculator"
              title="mostrar/ocultar Teclado Numerico"
            ></i>  
          </button> */}
          {/* <button title="mostrar/ocultar Precios"
            className="btn btn-warning"
            data-toggle="collapse"
            data-target="#collapsePrecios"
            aria-expanded="false"
            aria-controls="collapsePrecios">
            <i
              className="fa fa-coins"
              title="mostrar/ocultar Precios"
            ></i>
          </button> */}
        {/* </div> */}
      </React.Fragment>
    );
  }
}

export default BuscarClientePorDoc;
