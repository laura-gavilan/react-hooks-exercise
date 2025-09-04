import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";

export const PokemonViewer = () => {
    const [id, setId] = useState(1);

    const { data: pokemon, loading, error } = useFetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    const handleId = (e) => {
        setId(e.target.value);
    };

    
    return(
        <div>
            <input 
            type="text"
            value={id}
            onChange={handleId}
            placeholder="Busca tu Pokémon favorito por ID" />

            {loading && <p>Loading...</p>}

            {error && <p>{error.message}</p>}

            {pokemon && <p>{pokemon.id} {pokemon.name}</p>}
        </div>
    );
};