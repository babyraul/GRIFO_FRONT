import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
//import Empleados from './componentes/Empleados';
// import ClientesListaContainer from './componentes/clientes/ClientesListaContainerN';
import Landing from './Landing';

import "./componentes/styles/@fortawesome/fontawesome-free/css/all.css"

import { Provider } from 'react-redux';
import store from './redux/store';
import Layout from './LayoutPos';

function Pos() {
  //const filtro='7';
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout>
          <Switch>
            <Route exact path="/" component={Landing} />
          </Switch>
        </Layout>
      </BrowserRouter>
    </Provider>
  );
}

export default Pos;
