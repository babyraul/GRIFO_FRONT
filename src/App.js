import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
//import Empleados from './componentes/Empleados';
import Clientes from './componentes/Clientes';
import ClientesNuevo from './componentes/ClientesNuevo';
import Layout from './Layout';

function App() {
  //const filtro='7';
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/listaclientes" component={Clientes} />
            <Route exact path="/nuevocliente" component={ClientesNuevo} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
