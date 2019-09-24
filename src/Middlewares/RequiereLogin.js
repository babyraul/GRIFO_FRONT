import React from 'react';
import { Route } from 'react-router-dom';
import {Redirect} from "react-router-dom"
import { useSelector } from "react-redux";
import PageLoading from "../componentes/PageLoading";

const RequiereLogin = ({component: Component, ...props}) => {

    const sesion = useSelector(state => state.sesion);

    switch (sesion.isLoggedIn) {
        case true: return <Component sesion={sesion} {...props}/>
        case null: return <PageLoading/>
        case false: return <Redirect
                to={{
                    pathname: "/login",
                    state: { from: props.location }
                }}
            />;
    }
    
}

const RouterConLogin = ({component, ...props}) => <Route {...props} render={ () => <RequiereLogin component={component} />} />

export default RouterConLogin;