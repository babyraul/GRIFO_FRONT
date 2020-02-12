import React from 'react'
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
// import SelectSearch from 'react-select';


function SearchItem(props) {
    return(
        <SelectSearch
            options={props.data_SelectSearch} 
            className='select-search-box'
            placeholder="seleccionar tipo de comprobante..."
            name="IdProducto"
            onChange={props.handleChange_SelectSearch}
            value={props.id_SelectSearch}
            isClearable = {true}
            isSearchable = {true}
        />
    )
}

export default SearchItem;