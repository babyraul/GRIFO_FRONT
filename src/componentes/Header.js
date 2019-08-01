import React from "react";
import "./styles/Header.css";

class Header extends React.Component {
  render() {
    return (
      <div className="d-flex justify-content-start mb-4">
        <div className="parent">
          <h5 className="parent_font">{this.props.parent}</h5>
        </div>
        <div className="child">
          <p>{this.props.child}</p>
        </div>
      </div>
    );
  }
}

export default Header;
