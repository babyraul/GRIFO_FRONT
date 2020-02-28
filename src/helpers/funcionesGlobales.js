export const loadLogoByRUC = async(RUC) => {
    const response = await fetch(`/api/empresas/Logos/traer/${RUC}`);
    const data = response
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = data.url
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

 