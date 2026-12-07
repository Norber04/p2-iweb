import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Header.jsx";
import SearchPage from "./SearchPage.jsx";
import CONFIG from "./config/config.js";
import { mockdata } from "./constants/products.js";
import { Spinner } from "react-bootstrap";
import { Route, Routes } from "react-router";
import ProductPage from "./ProductPage.jsx";
import NoMatch from "./NoMatch.jsx";

function App() {
  const [loading, setLoading] = useState(true);
  const [theproducts, setTheproducts] = useState(null);
  const [error, setError] = useState(null);

  const callServer = async () => {
    setLoading(true);
    let products = [];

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

    setTheproducts(products);
    setTimeout(() => {
      setLoading(false);
    }, CONFIG.loading_timeout_ms);
  };

  useEffect(() => {
    callServer();
  }, []);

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
      {!loading && theproducts && (
        <Routes>
          <Route path="/" element={<SearchPage theproducts={theproducts} />} />
          <Route
            path="/products/:productId"
            element={<ProductPage theproducts={theproducts} />}
          />
          <Route path="*" element={<NoMatch />} />
        </Routes>
      )}
      {error && <h1>Ha habido un error: {error.description}</h1>}
    </div>
  );
}

export default App;
