import React from 'react'


export class ConfirmAccess extends React.Component {

    constructor(props) {
        super(props);
    }



    render() {
        return (
            <>
                <div className="row">
                    <div className="col-sm-auto">
                        Access code
                    </div>
                    <div className="col-sm">
                        <input type="text" className="form-control"/>
                    </div>
                </div>
                <div className="row">
                    <button className="btn btn-outline-primary">Ok</button>
                </div>
                <div className="row">
                    <div className="col-sm">
                        <button className="btn btn-link">Enviar solicitud de permiso</button>
                    </div>
                </div>
            </>
        );
    }

}
