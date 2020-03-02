import React from 'react';
import { BrowserRouter, Switch, Route, useRouteMatch } from 'react-router-dom';
import New from './New';

const NotasCredito = () => {
    const { url } = useRouteMatch();
    return (
        <Switch>
            <Route exact path={`${url}/new/:IdRegistroVenta`} component={New} />
        </Switch>
    )
}

export default NotasCredito;