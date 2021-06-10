import React from "react";

export default class Cotizaciones extends React.Component {


    render() {
        return (
            <div>
                <a href="#" onClick={e => {
                    e.preventDefault();
                    this.props.history.push('/cotizaciones/crear')
                }}>Crear cotización</a>
            </div>
        )
    }
}
