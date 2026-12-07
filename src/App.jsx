import { useState } from "react";
import "./App.css";
import Header from "./Header.jsx";
import SearchPage from "./SearchPage.jsx";
import CONFIG from "./config/config.js";
import { mockdata } from "./constants/products.js";
import { Spinner } from "react-bootstrap";

function App() {
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [theproducts, setTheproducts] = useState(null);
  const [error, setError] = useState(null);

  const callServer = async () => {
    setLoading(true);
    let products;

    if (CONFIG.use_server) {
      try {
        const response = await fetch(
          CONFIG.server_url + "?limit=" + CONFIG.num_items,
        );
        const data = await response.json();
        products = data.products;
        setError(null);
      } catch (error) {
        console.log(error);
        setError({ description: error.message });
      }
    } else {
      products = mockdata.products;
      setError(null);
    }

    if (query.trim() !== "") {
      products = products.filter((product) => {
        return product.title.toLowerCase().includes(query.toLowerCase());
      });
    }
    setTheproducts(products);
    setError(null);
    setLoading(false);
  };

  return (
    <div className="App">
      <Header />

      {loading && (
        <Spinner
          id="myspinner"
          className="loading"
          animation="border"
          role="status"
        />
      )}
      <SearchPage
        contenido={query}
        setContenido={setQuery}
        callServer={callServer}
        theproducts={theproducts}
      />
      {error && <h1>Ha habido un error: {error.description}</h1>}
    </div>
  );
}

export default App;
