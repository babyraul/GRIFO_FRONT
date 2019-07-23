import React from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados';
import EditarEmpleado from './componentes/EditarEmpleado';

function App() {
  return (
    <BrowserRouter>
        <Switch>
          <Route exact path="/empleados" component={Empleados} />
          <Route exact path="/empleados/edit/:IdEmpleado" component={EditarEmpleado} />
        </Switch>
    </BrowserRouter>
    );
}

export default App;
