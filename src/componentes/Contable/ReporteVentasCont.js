import React from "react";

export default class ReporteVentasCont extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
        }
        this.onFilterPressed = this.onFilterPressed.bind(this);
    }


    onFilterPressed(params) {

    }

    render() {
        return (
            <>

                <div className="row">
                    <div>

                    </div>
                </div>
            </>
        )
    }
}
