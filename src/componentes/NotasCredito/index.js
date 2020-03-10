import React from 'react';
import { Switch, Route, useRouteMatch } from 'react-router-dom';
import New from './New';
import List from './List';

const NotasCredito = () => {
    const { url } = useRouteMatch();
    return (
        <Switch>
            <Route exact path={url} component={List} />
            <Route exact path={`${url}/new/:IdRegistroVenta`} component={New} />
        </Switch>
    )
}

export default NotasCredito;