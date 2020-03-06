export const loadLogoByRUC = async(RUC,tipoImagen) => {
    const response = await fetch(``);
    const data = response
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = `${process.env.REACT_APP_API_FACTURADOR_URL}/download/img/${RUC}/${tipoImagen}`;
    });
  }
  
  export const loadImagePublic = (url)=> {
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = url;
    });
  }

 