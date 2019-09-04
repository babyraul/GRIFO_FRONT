import React from "react";
import "./styles/PageError.css";

class PageError extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return( 
      <>
      
    <div className="alert alert-danger PageError"><h6>Error:</h6>{this.props.error.message}</div>
    </>
    );
  }
}
export default PageError;
