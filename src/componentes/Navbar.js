import React from 'react';
import './styles/Navbar.css';
import logo from'./images/logo_ecobedo_medina1.png'

class Navbar extends React.Component {
    render() {
        return (
            <div className= ''>
                <div className="nav">
                <img className='logo' src={logo} alt="LogoEM" />
                </div> 
            </div>
        );
    }
}

export default Navbar;