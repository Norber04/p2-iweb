import { useState } from "react";
import Lista from "./Lista.jsx";
import Location from "./Location.jsx";
import { useSearchParams } from "react-router";

export default function SearchPage(props) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");

  const busqueda = searchParams.get("q") || "";
  const categoria = searchParams.get("category") || "All";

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

  const cambiarCategoria = (nuevaCategoria) => {
    const params = new URLSearchParams(searchParams);

    if (nuevaCategoria === "All") {
      params.delete("category");
    } else {
      params.set("category", nuevaCategoria);
    }

    setSearchParams(params);
  };

  const buscar = () => {
    const params = new URLSearchParams(searchParams);

    if (query.trim() === "") {
      params.delete("q");
    } else {
      params.set("q", query.trim());
    }

    setSearchParams(params);
  };

  return (
    <div>
      <Location />

      <h2 id="catálogo">catálogo</h2>

      <input
        type="text"
        id="filtro"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Texto a buscar"
      />

      <button id="buscador" onClick={buscar}>
        Buscar
      </button>

      <select
        id="miselector"
        value={categoria}
        onChange={(e) => cambiarCategoria(e.target.value)}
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
