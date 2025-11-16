import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"


const ActualizarDestinos= ({listaDeDestinos, setListaDeDestinos, logOut, setLogin})=>{

    const navegar= useNavigate();
    const {id}= useParams();
    const [data, setData]= useState({lugar:"", descripcion:"", tips: "", epoca: "",costo: "", autor: {}})
    const [errors, setErrors]= useState({})

    const index = listaDeDestinos?.findIndex((destino) => destino._id === id) ?? -1;


    const actualizarDestinos = (e)=> {

        e.preventDefault();

        const URL = `http://localhost:8080/api/destinos/actualizar/${id}`
        console.log("THeeeeeeeeeeeeeeee xxxxxxxxxxxxxxxxxxxx")

        axios.put(URL, data, {headers : {token_usuario : localStorage.getItem("token")}}).then(
            response=> {
                const copiaListaDeDestinos= [...listaDeDestinos]
                copiaListaDeDestinos[index]= response.data;
                setListaDeDestinos(copiaListaDeDestinos)
                setLogin(true)
                navegar(`/destinos/${id}`)
            }

        ).catch(e=>{
             if(e.status==406){
                 logOut()}
            setErrors(e.response?.data?.errors )
    
    })}


    const actualizarEstado= (e)=>{
        setData({...data,[e.target.name] : e.target.value})
    }

    
    useEffect(() => {
        const URL = `http://localhost:8080/api/destinos/${id}`
        axios(URL, {headers: {token_usuario : localStorage.getItem("token")}}).then(
            response => {
                setData(response.data)
                setLogin(true)
            }
        ).catch(e => {
                setErrors(e)
                if(e.status == 406){
                    logOut()
                }
            }
        )
    },[])


    return(
        <>
        <h2 className="text-center">Edita tu Destino!</h2>
        <div className="d-flex justify-content-center">
        <form className="row w-50" onSubmit={(e)=>actualizarDestinos(e)}>
            <div className="mb-3">
                <label htmlFor="lugar">Título:</label>
                <input type="text" name="lugar" id="lugar" value={data.lugar} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors?.lugar && <p style={{color : "red"}}>{errors.lugar}</p>}
            </div>

            <div className="mb-3">
                <label htmlFor="descripcion">Descripción:</label>
                <input type="text" name="descripcion" id="descripcion" value={data.descripcion} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors?.descripcion && <p style={{color : "red"}}>{errors.descripcion}</p>}

            </div>

            <div className="mb-3">
                <label htmlFor="categoria">Categoría/Tema:</label>
                <input type="text" name="categoria" id="categoria" value={data.categoria} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors?.categoria && <p style={{color : "red"}}>{errors.categoria}</p>}
            </div>
            <button className="btn btn-success">Actualizar Receta</button>
        </form>
        </div>
        
        </>
    )
}


export default ActualizarDestinos