import axios from "axios"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode"

const DestinosAPI= ({setListaDeDestinos, login, setLogin, setMe, listaDeDestinos, me})=>{

    const navegar = useNavigate();
    
    
    const getDataDestinos=()=>{

        const URL= "http://localhost:8080/api/destinos"
        axios(URL, {headers : {token_usuario : localStorage.getItem("token")}}).then(response=>{
            setListaDeDestinos(response.data)
            setLogin(true)
            setMe(jwtDecode(localStorage.getItem("token")))
        }).catch((e=> { 
           navegar("/login")
            setLogin(false)
        }))
    }

    useEffect(()=>  {getDataDestinos()},  [])



    return(
        <>
        <h2 className="text-center">Todos los Destinos</h2>
       <div>
            <table className="table">
                <thead>
                    
                    <tr >
                    <th scope="col">Lugar</th>
                    <th scope="col">Detalle</th>
                    <th scope="col">Modificar</th>
                    </tr>
                    
                </thead>
                <tbody>
                {listaDeDestinos.map((destino, index)=>(
                    <tr key={index}>
                    <td>{destino.lugar}</td>
                    <td><Link to={`/destinos/${destino._id}`}>Ver</Link></td>
                    <td>{destino.autor?.email== me?.email ? <Link to={`/destinos/actualizar/${destino._id}`}>Editar</Link> : <></>} </td>
                    </tr>
                ))}            
                </tbody>
                </table>
        </div>

        </>
    )
}

export default DestinosAPI