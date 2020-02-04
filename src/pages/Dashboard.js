import React, { Component } from "react";
import logo from "../componentes/images/mifacturaperu.png";
import "./styles/Dashboard.css";

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <>
        <div className="dashboard">
          <div className="dashboard__content">
              <div className="dashboard__content--item-g">
d
              </div>
              <div className="dashboard__content--item-d">
a
              </div>
              <div className="dashboard__content--item-g">
d
              </div>
          </div>
          <div className="dashboard__footer">
            <img src={logo} height="160" width="140"></img>
          </div>
        </div>
      </>
    );
  }
}

export default Dashboard;
