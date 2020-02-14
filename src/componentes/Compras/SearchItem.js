import React from 'react'
// import SelectSearch from "react-select-search";
// import "../../pages/styles/SelectSearch.css";
import SelectSearch from 'react-select';


function SearchItem(props) {
    return(
        <SelectSearch
            // className="form-control form-control-sm" 
            options={props.data_SelectSearch} 
            // className='select-search-box'
            placeholder="elija un item"
            name="IdProducto"
            onChange={props.onChange}
            // value={props.id_SelectSearch}
            isSearchable={true}
            // isClearable = {true}
            // isSearchable = {true}
        />
    )
}

export default SearchItem;