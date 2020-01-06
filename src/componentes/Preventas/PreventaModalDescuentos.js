import React from 'react';

class PreventaModalDescuentos extends React.Component{
    render(){
        return(
            <React.Fragment>
                <div className="row form-group col-12">
                    <label>Descuento</label>
                    <input
                        type="number"
                        //style={{ backgroundColor: "#2E60FA", color: "white" }}
                        step="any"
                        min="0"
                        max="999999.999999"
                        value={this.props.ItemDescuento.Descuento}
                        onChange={e => this.props.DescuentoChange(e, this.props.ItemDescuento)}
                    />
                </div>
            </React.Fragment>
        )
    }
}

export default PreventaModalDescuentos