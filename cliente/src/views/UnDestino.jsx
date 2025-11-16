import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const UnDestino = ({listaDeDestinos, setListaDeDestinos, logOut, setLogin, me}) => {
    const navegar = useNavigate()
    const {id} = useParams();
    const [dataDestinos, setDataDestinos]= useState({lugar:"", descripcion:"", tips: "", epoca: "",costo:"", autor: {}})
    const [error,setErrors] = useState('')


    const getData = ()=> {
        const URL = `http://localhost:8080/api/destinos/${id}`
        axios(URL, {headers: {token_usuario : localStorage.getItem("token")}}).then(
            response => {
                setDataForos(response.data)
                setLogin(true)
            }
        ).catch(e => {
                setErrors(e)
                if(e.status == 406){
                    logOut()
                }
            }
        )
    }

    const actualizarDestinos= ()=>{
        console.log(id)
        navegar(`/destinos/actualizar/${id}`)
    }


    useEffect(()=>{
    getData()
    }, [id]);


    const eliminarDestinos = () => {
        const URL = `http://localhost:8080/api/destinos/${id}`
        axios.delete(URL, {headers: {token_usuario : localStorage.getItem("token")}}).then(
            response => {
                setListaDeDestinos(listaDeDestinos.filter( destino => destino._id != id))
                setLogin(true)
                navegar('/foros')
            }
        ).catch(
            e => {
                // if(e.status == 406) {
                //     logOut()
                // }
                console.log(e)
            }
        )
    }

    return(
        <>
        <h2 className="text-center">{dataDestinos.titulo}</h2> 
        <div className="row d-flex justify-content-center p-4"> 
            <div className="card w-25 "> 
                <div className="card-body">
                    <div> 
                        <h3 className="card-title">Foro creado por: {dataDestinos?.autor?.primerNombre}</h3> 
                        
                        <p className="card-text">Categoría/Tema: {dataDestinos.categoria}</p> 

                        <h4 className="card-subtitle">Descripción: {dataDestinos.descripcion}</h4> 
                    </div> 
                    <div className="card-body d-flex justify-content-between"> 
                    {dataForos.autor?.email==me.email && (<button className="btn btn-danger" onClick={eliminarForos}>Eliminar</button>)}
                         
                    </div> 
                </div> 
            </div> 
        </div> 
        </>
    )
}

export default UnDestino;