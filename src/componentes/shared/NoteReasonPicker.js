import React from 'react';
import AsyncSelect from "react-select/async/dist/react-select.esm";
import {convertObjToQueryParams} from "../../helpers/utils";

export default class NoteReasonPicker extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            reasons: [],
            isLoading: true
        }
        this.searchReasons = this.searchReasons.bind(this)
        this.onChangeReason = this.onChangeReason.bind(this)
    }

    searchReasons(query) {
        return new Promise((resolve, reject) => {
            this.setState({isLoading: true})
            const queryParams = this.props.queryParams && Object.keys(this.props.queryParams).length ?
                convertObjToQueryParams(this.props.queryParams) : '';

            fetch(`/api/notascd/reasons?${queryParams}&name=${query}`)
                .then(r => r.json())
                .then(reasons => {
                    resolve(reasons.map(r => {
                        return {...r, value: r.IdTipoNCD, label: r.DescripcionTipoNCD}
                    }))
                }).catch(reject)
                .finally(() => this.setState({isLoading: false}))
        })
    }

    onChangeReason(e) {
        this.props.onChangeReason(e ? (this.isMulti() ? e : [e]) : [])
    }

    isMulti() {
        return Boolean(this.props.isMulti);
    }

    render() {
        return (
            <>
                <AsyncSelect
                    onChange={this.onChangeReason}
                    loadOptions={this.searchReasons}
                    isClearable={true}
                    isLoading={this.state.isLoading}
                    isMulti={this.isMulti()}
                    placeholder="Seleccionar"
                />
            </>
        )
    }

}
