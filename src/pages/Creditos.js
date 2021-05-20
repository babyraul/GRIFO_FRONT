import React, {Component} from "react";

export default class Creditos extends Component {

    constructor(props) {
        super(props);
        this.state = {
            fechaInicio: new Date(),
            fechaFin: new Date()
        }
    }

    componentDidMount() {


    }

    render() {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-sm-auto">
                        Fecha
                    </div>
                    <div className="col-sm">
                        <input type="date" className="form-control" value={this.state.fechaInicio}/>
                    </div>
                    <div className="col-sm-auto">
                        entre
                    </div>
                    <div className="col-sm">
                        <input type="date" className="form-control" value={this.state.fechaFin}/>
                    </div>
                </div>
            </div>
        );
    }
}
