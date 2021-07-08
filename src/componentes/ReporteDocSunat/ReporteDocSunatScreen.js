import FiltroReportDocSunat from "./FiltroReportDocSunat";
import React from "react";

export default class ReporteDocSunatScreen extends React.Component {

    constructor(props) {
        super(props);
        this.state = {}
        this.onFilterPressedHandler = this.onFilterPressedHandler.bind(this);
    }

    onFilterPressedHandler(payload) {
        
    }

    render() {
        return (
            <div className="container">
                <div className="alert alert-info">
                    La duración de descarga del reporte es directamente proporcional a la cantidad de días
                    comprendidos entre la fecha de inicio y fin.
                </div>

                <FiltroReportDocSunat onFilterPressed={this.onFilterPressedHandler}/>
            </div>
        );
    }
}
