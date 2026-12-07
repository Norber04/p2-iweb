import { useNavigate, useParams } from "react-router";
import Location from "./Location";
import { useState } from "react";
import CONFIG from "./config/config";

export default function ProductPage(props) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  const product = props.theproducts.find(({ id }) => {
    return id === Number(productId);
  });

  if (!product) {
    return (
      <div>
        <Location />
        <h2>Producto no encontrado</h2>
        <button id="volver" onClick={() => navigate("/")}>
          Volver
        </button>
      </div>
    );
  }

  const reviews = product.reviews || [];

  const media = () => {
    if (reviews.length > 0) {
      return (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      );
    } else {
      return 0;
    }
  };

  const comentarios = reviews.slice(-3);

  const generarResumen = async () => {
    setLoadingSummary(true);
    setSummary("");

    const prompt = `Crea un resumen de los siguientes comentarios de un producto. El producto es ${product.title}, ${comentarios.map((review) => `- ${review.comment} (Rating: ${review.rating})`).join("\n")}`;

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${CONFIG.groq_api_key}`,
          },
          body: JSON.stringify({
            model: CONFIG.groq_model,
            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
          }),
        },
      );
      if (response.status >= 400) {
        throw new Error(`Error de Groq: ${response.status}`);
      }

      const data = await response.json();

      if (data.choices?.[0]?.message?.content) {
        setSummary(data.choices[0].message.content);
      } else {
        setSummary("No se ha podido generar el resumen.");
      }
    } catch (error) {
      console.error("Error al generar el resumen:", error);
      setSummary("Error al conectar con el servicio de IA.");
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div>
      <Location />

      <h2 id="titulo">{product.title}</h2>

      <img src={product.thumbnail} alt={product.title} />

      <p>{product.description}</p>
      <p>Precio: {product.price}</p>

      <button id="volver" onClick={() => navigate("/")}>
        Volver
      </button>

      <div id="comments">
        <div>
          {" "}
          Media de valoraciones:
          <span id="mediaresult">{media().toFixed(2)}</span>
        </div>

        <h5>Últimos 3 comentarios:</h5>
        {comentarios.map((review, index) => (
          <div className="comment" key={index}>
            <p>{review.reviewerName}</p>
            <p>{review.comment}</p>
            <p>Rating: {review.rating}</p>
          </div>
        ))}

        <button
          id="summarybtn"
          onClick={generarResumen}
          disabled={loadingSummary}
        >
          {loadingSummary ? "Generando resumen..." : "Generar resumen con IA"}
        </button>

        {summary && <div className="summary">{summary}</div>}
      </div>
    </div>
  );
}
