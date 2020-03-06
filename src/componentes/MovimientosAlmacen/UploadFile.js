import React from 'react'

class UploadFile extends React.Component{

    async onChange(e) {
        debugger
        let file = e.target.files[0]
        const formData = new FormData()

        console.log(process.env.REACT_APP_API_FACTURADOR_URL)
        
        formData.append("file",file)
        const res = await fetch(`${process.env.REACT_APP_API_FACTURADOR_URL}/uploadlogo/20601756103/logo`,{method: "POST", body: formData})
        const rpta = await res.json()
        console.log(rpta)
    }


    render(){
        return(
            <div onSubmit={this.onFormSubmit}>
                <h1>Cargar Archivo</h1>
                <input type="file" name="file" onChange={(e)=>this.onChange(e)} />
            </div>
        )
    }
}

export default UploadFile