import { useState } from "react";
import Lista from "./Lista.jsx";
import Location from "./Location.jsx";
import { useSearchParams } from "react-router";
import Header from "./Header.jsx";
import Formulario from "./Formulario.jsx";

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
      <Header />

      <Location />

      <h2 id="catálogo">catálogo</h2>

      <Formulario
        query={query}
        setQuery={setQuery}
        buscar={buscar}
        categoria={categoria}
        cambiarCategoria={cambiarCategoria}
        categorias={categorias}
      />

      {props.theproducts && <Lista theproducts={filtro()} />}
    </div>
  );
}
