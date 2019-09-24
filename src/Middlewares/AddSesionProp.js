import React from 'react';
import { useSelector } from "react-redux";
import PageLoading from "../componentes/PageLoading";

const AddSesionProp = ({component: Component, ...props}) => {
    
    const sesion = useSelector(state => state.sesion);

    if (sesion.loading === true)
        return <PageLoading/>

    return <Component sesion={sesion} {...props}/>
    
}

export default AddSesionProp;