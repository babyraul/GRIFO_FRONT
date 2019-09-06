import React from "react";
import PropTypes from 'prop-types';
 
const propTypes = {
    baseColor: PropTypes.string,
    activeColor: PropTypes.string,
    overlayColor: PropTypes.string
};
 
const defaultProps = {
    baseColor: 'gray',
    activeColor: 'green',
    overlayColor: 'rgba(255,255,255,0.3)'
};
 
class FileUploader extends React.Component {
    constructor(props) {
        super(props);
         
        this.state = {
            active: false, //Este valor se modifica cuando se arrastra por encima del componente o se abandona el mismo.
            imageSrc: '', //De aquí se toma el valor para mostrar en la vista previa.
            loaded: false //Se modifica cuando la imagen se carga por completo.
        }
         
        this.onDragEnter  = this.onDragEnter.bind(this);
        this.onDragLeave  = this.onDragLeave.bind(this);
        this.onDrop       = this.onDrop.bind(this);
        this.onFileChange = this.onFileChange.bind(this);
    }
     //Ambos solamente servirán para cambiar la propiedad active del estado del componente.
    onDragEnter(e) {
        this.setState({ active: true });
    }
     
    onDragLeave(e) {
        this.setState({ active: false });
    }
     
    onDragOver(e) { //Lo usamos solamente para cancelar el comportamiento por defecto del navegador.
        e.preventDefault(); 
    }
     
    onDrop(e) { //El método onDrop que se ejecuta al soltar el archivo sobre el componente, lo usamos para ejecutar la función onFileChange pasándole el objeto del archivo arrastrado.
        e.preventDefault();
        this.setState({ active: false });
        this.onFileChange(e, e.dataTransfer.files[0]);
    }
     
    onFileChange(e, file) { //Es la que se ejecuta cuando se detecta que el valor del input ha cambiado, es decir, cuando se ha seleccionado un archivo.
        
        var file = file || e.target.files[0],
            pattern = /image-*/,
            reader = new FileReader();

        if (!file.type.match(pattern)) {
            alert('Formato inválido');
            return;
        }
         
        this.setState({ loaded: false });
         
        reader.onload = (e) => {
            this.setState({ 
                imageSrc: reader.result, 
                loaded: true
            }); 
        }
         
        reader.readAsDataURL(file);
    }
     
    getFileObject() {
        return this.refs.input.files[0];
    }
     
    getFileString() {
        return this.state.imageSrc;
    }
     
    render() {
        let state = this.state,
            props = this.props,
            labelClass  = `uploader ${state.loaded && 'loaded'}`,
            borderColor = state.active ? props.activeColor : props.baseColor,
            iconColor   = state.active 
                ? props.activeColor
                : (state.loaded) 
                    ? props.overlayColor 
                    : props.baseColor;
         
        return (
            <label 
                className={labelClass}
                onDragEnter={this.onDragEnter}
                onDragLeave={this.onDragLeave} 
                onDragOver={this.onDragOver}
                onDrop={this.onDrop}
                style={{outlineColor: borderColor}}>
                 
                
                <i className="icon icon-upload"
                    style={{ color: iconColor }}></i>
                <input type="file" accept="image/*" onChange={this.onFileChange} ref="input" />
                <img src={state.imageSrc} className={state.loaded && 'loaded'}/>
            </label>
        );
    }
}
 
FileUploader.propTypes = propTypes;
FileUploader.defaultProps = defaultProps;
 
export default FileUploader;