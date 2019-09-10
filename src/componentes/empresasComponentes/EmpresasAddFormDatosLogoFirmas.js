import React from "react";
import {Link} from 'react-router-dom';

class EmpresasAddFormDatosLogoFirmas extends React.Component {
    render(){
        return (
                    <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                            <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                {/* #### LOGO #### */}
                                <div className="row form-group col-12 ml-1">
                                    <div className="input-group-prepend">
                                        <span className="input-group-text" id="inputGroupFileAddon01">Logo</span>
                                    </div>
                                    <div className="custom-file col-10">
                                        <input 
                                            required 
                                            type="file" 
                                            className="custom-file-input" 
                                            aria-describedby="inputGroupFileAddon01" 
                                            id="logoInput"  
                                            onChange={this.props.validarExt}>
                                        </input>
                                        <label className="custom-file-label" align="left">Buscar Logo...</label>
                                        <div className="invalid-feedback">Subir una imagen por favor</div>
                                    </div>
                                </div>
                                <div className="row form-group col-12 ">
                                    <div id="visorLogo"></div>
                                </div>
                                {/* #### FIRMA #### */}
                                <div className="input-group col-12">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="inputGroupFileAddon02">Firma</span>
                                            </div>
                                                <div className="custom-file col-10">
                                                    {/*Logo <FileUploader ref="uploader" name="Logo"/>*/}
                                                    <input 
                                                        required 
                                                        type="file" 
                                                        className="custom-file-input" 
                                                        aria-describedby="inputGroupFileAddon02" 
                                                        id="FirmaInput" name="Firma" 
                                                        onChange={this.props.validarExtFirma}>
                                                    </input>
                                                    <label className="custom-file-label" align="left">Buscar Firma...</label>
                                                    <div className="invalid-feedback">Subir una imagen por favor</div>
                                                    
                                                </div>
                                            </div>
                                            <div className="row form-group col-12 ">
                                                <div id="visorFirma"></div>
                                            </div>
                                            <div align="center">
                                <Link className="btn btn-secondary m-3" to="/empresas">
                                    Volver
                                </Link>
                                <button className="btn btn-primary" type="submit">Guardar <i className="ml-1 fa fa-save"></i></button>
                            </div>

                            </div>
                        </div>
        );
    }
}
export default EmpresasAddFormDatosLogoFirmas;