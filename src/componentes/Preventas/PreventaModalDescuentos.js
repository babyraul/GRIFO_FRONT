import React from 'react';

class PreventaModalDescuentos extends React.Component{
    render(){
        return(
            <React.Fragment>
                <div className="row form-group col-12">
                    {this.props.ItemDescuento.NombreProducto}
                </div>    
                {this.props.ItemDescuento.NombrePresentacion == "PRINCIPAL"? null :
                <div className="row form-group col-12">
                    {this.props.ItemDescuento.NombrePresentacion}
                </div>
                }   
                <div className="row form-group col-12">
                    
                    <label className="mr-1">Descuento</label>
                    <input
                        type="number"
                        //style={{ backgroundColor: "#2E60FA", color: "white" }}
                        step="any"
                        min="0"
                        max="999999.999999"
                        value={this.props.ItemDescuento.Descuento}
                        onChange={e => this.props.DescuentoChange(e, this.props.ItemDescuento)}
                        autoFocus
                    />
                </div>
            </React.Fragment>
        )
    }
}

export default PreventaModalDescuentos