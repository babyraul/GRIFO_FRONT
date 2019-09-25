import React from 'react';
import ReactDOM from 'react-dom';
import firebase from 'firebase';
import './index.css';
import App from './App';
// import Pos from './Pos'
import * as serviceWorker from './serviceWorker';

firebase.initializeApp({
    apiKey: "AIzaSyC-DCZJE0pTEuyDJYAcFy8uEjFMe-gbKQQ",
    authDomain: "escobmedcaj.firebaseapp.com",
    databaseURL: "https://escobmedcaj.firebaseio.com",
    projectId: "escobmedcaj",
    storageBucket: "escobmedcaj.appspot.com",
    messagingSenderId: "421947672145",
    appId: "1:421947672145:web:79513716304fa4b97a5a70"
});

ReactDOM.render(<App />, document.getElementById('root'));
// ReactDOM.render(<Pos />, document.getElementById('root'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
