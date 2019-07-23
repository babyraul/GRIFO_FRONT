import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados';
import Layout from './Layout';

function App() {
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/api/empleados" component={Empleados} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
