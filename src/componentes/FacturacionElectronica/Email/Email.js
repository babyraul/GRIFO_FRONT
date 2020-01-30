import React from 'react';
import "./stylusemail.css";
import { modules } from "react-data-export";
import {crearDocPDF} from "../../../pages/RegistroVentas/A4";
import fs from "fs";

const createObjMail = async (blob) => {
  try {
    const config = {
      method: 'POST',
      // headers: {
      //     'Accept': 'application/json',
      //     'Content-Type': 'application/json',
      // },
      body: blob
      // body: JSON.stringify({
      //     IdCliente: "1"
      // })
    };
    
    const response = await fetch(`${process.env.REACT_APP_API_FACTURADOR_URL}/sendemail`, config);
    const rpta = await response.json();

    return rpta
  } catch (error) {
    console.log(error)
  }
}

export default createObjMail