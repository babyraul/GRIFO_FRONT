import React from 'react';
import SearchItem from './SearchItem'
import ListItems from './ListItems'


class OrdenCompraNueva extends React.Component {
    constructor () {
        super();
        this.state={
            loading: false,
            error: null,
            data: [],
            id_SelectSearch:''
        }
    }

    componentDidMount () {
        debugger;
    }

    handleChange_SelectSearch () {

    }

    render () {
        return(
            <div>
                <div className="d-flex align-items-start flex-row">
                    <div className="mb-auto p-2">
                        <div className="d-flex align-items-start flex-column">
                            <div className="p-2">
                                <SearchItem 
                                    data_SelectSearch={this.state.data} 
                                    handleChange_SelectSearch={this.handleChange_SelectSearch} 
                                    id_SelectSearch={this.state.id_SelectSearch} 
                                />
                                
                            </div>
                            <div className="p-2">
                                <ListItems/>
                            </div>
                        </div>
                    </div>
                    <div className="p-2">
                        <ListItems/>
                    </div>
                </div>
                <div className="d-flex justify-content-center flex-row">
                    <div className="p-2">
                        Aqui va el footer
                    </div>
                </div>
            </div>
        )
    }
}

export default OrdenCompraNueva;