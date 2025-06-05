import React from 'react';

const IslasSelector = () => (
  <div className="mb-3">
    <div className="d-flex justify-content-between mb-2">
      {[1,2,3,4].map(isla => (
        <div key={isla} className="text-center">
          <button className="btn btn-teal btn-lg mb-1" style={{width: '60px', height: '50px', fontWeight: 'bold'}}> {isla} <br/> <span style={{fontSize: '0.8em'}}>Isla</span> </button>
          <div>
            <button className="btn btn-outline-secondary btn-sm mx-1">1</button>
            <button className="btn btn-outline-secondary btn-sm mx-1">2</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default IslasSelector; 