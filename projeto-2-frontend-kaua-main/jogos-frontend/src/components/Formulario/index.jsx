import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./index.css";

export default function Formulario(props) {
    const [jogo, setJogo] = useState("");
    const navigate = useNavigate();

    function Submit(event){
        event.preventDefault();
        props.getjogos(jogo)
    }

    function irParaFavoritos() {
        navigate("/favoritos");
    }

    return (
        <form className="form-card" onSubmit={Submit}>
            <input
                className="form-card-title"
                type="text"
                name="titulo"
                placeholder="Jogo"
                onChange={(event) => setJogo(event.target.value)}
            /> 
            <button className="btn" type="submit">Buscar</button>
            <button className="favoritos" onClick={irParaFavoritos}>Favoritos</button>
        </form>
    );
}
