import React from "react";

export default class InvoiceInfoInput extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            text: ""
        }
    }


    render() {
        return (
            <>
                {this.props.aliasAsText ? (
                        <textarea
                            style={{width: "500px", borderColor: "#01a59c", borderWidth: "3px", borderTopColor: "#01a59c"}}
                            placeholder={this.props.placeholder}
                            name="Alias"
                            onChange={e => this.setState({text: e.target.value})}>{this.state.text}</textarea>
                    )
                    : (<input
                        hidden={Boolean(this.props.hideAlias)}
                        className={this.props.aliasClass || "inputAlias"}
                        name="Alias"
                        onChange={e => this.setState({text: e.target.value})}
                        type="text"
                        value={this.state.text}
                        style={this.props.aliasStyle || {}}
                        placeholder={this.props.placeholder || "Alias (opcional)"}
                    />)
                }
            </>
        );
    }

}
