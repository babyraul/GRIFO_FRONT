import React from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados';

function App() {
  return (
    <BrowserRouter>
        <Switch>
          <Route exact path="/api/empleados" component={Empleados} />
          
        </Switch>
    </BrowserRouter>
    );
}

export default App;
