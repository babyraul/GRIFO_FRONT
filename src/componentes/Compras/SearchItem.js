import React from 'react'
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";


function SearchItem(props) {
    return(
        <SelectSearch
            options={props.data_SelectSearch} 
            className='select-search-box'
            placeholder="seleccionar tipo de comprobante..."
            name="IdTipoDocumentoSunat"
            onChange={props.handleChange_SelectSearch}
            value={props.id_SelectSearch}
        />
    )
}

export default SearchItem;