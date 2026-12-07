import { useState } from "react";
import Lista from "./Lista.jsx";

export default function SearchPage(props) {
  const [query, setQuery] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const filtro = () => {
    let products = props.theproducts;
    if (busqueda.trim() !== "") {
      products = products.filter((product) => {
        return product.title.toLowerCase().includes(busqueda.toLowerCase());
      });
    }

    return products;
  };

  return (
    <div>
      <h2 id="catálogo">catálogo</h2>

      <input
        type="text"
        id="filtro"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Texto a buscar"
      />

      <button id="buscador" onClick={() => setBusqueda(query)}>
        Buscar
      </button>

      {props.theproducts && <Lista theproducts={filtro()} />}
    </div>
  );
}
