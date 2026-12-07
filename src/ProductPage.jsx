import { useNavigate, useParams } from "react-router";
import Location from "./Location";

export default function ProductPage(props) {
  const { productId } = useParams();
  const navigate = useNavigate();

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
          <span id="mediaresultado">{media().toFixed(2)}</span>
        </div>

        <h5>Ultimos 3 comentarios:</h5>
        {comentarios.map((review, index) => (
          <div className="comment" key={index}>
            <p>{review.reviewerName}</p>
            <p>{review.comment}</p>
            <p>Rating: {review.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
