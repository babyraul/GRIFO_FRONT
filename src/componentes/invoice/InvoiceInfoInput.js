import React from "react";

export default class InvoiceInfoInput extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            text: ""
        }
        this.onChangeInfo = this.onChangeInfo.bind(this)
    }

    onChangeInfo(e) {
        const val = e.target.value
        this.setState({text: val})
        this.props.onChangeInfo(val)
    }

    render() {
        return (
            <>
                {this.props.aliasAsText ? (
                        <textarea
                            placeholder={this.props.placeholder}
                            name="Alias"
                            onChange={this.onChangeInfo}>{this.state.text}</textarea>
                    )
                    : (<input
                        hidden={Boolean(this.props.hideAlias)}
                        className={this.props.aliasClass || "form-control mt-2"}
                        name="Alias"
                        onChange={this.onChangeInfo}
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
