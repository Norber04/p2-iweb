import { useState } from "react";
import Lista from "./Lista.jsx";

export default function SearchPage(props) {
  const [query, setQuery] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("All");

  const categorias = [
    ...new Set(props.theproducts?.map((product) => product.category) || []),
  ];

  const filtro = () => {
    let products = props.theproducts || [];
    if (busqueda.trim() !== "") {
      products = products.filter((product) => {
        return product.title.toLowerCase().includes(busqueda.toLowerCase());
      });
    }

    if (categoria !== "All") {
      products = products.filter((product) => {
        return product.category === categoria;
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

      <select
        id="miselector"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="All">All</option>
        {categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {props.theproducts && <Lista theproducts={filtro()} />}
    </div>
  );
}
