import { Card } from "react-bootstrap";
import { Link } from "react-router";

export default function Lista(props) {
  return (
    <div id="productosresultados">
      {props.theproducts.map((item) => (
        <Link to={`/products/${item.id}`} key={item.id}>
          <Card className="miproducto" key={item.id}>
            <Card.Img variant="top" src={item.thumbnail} />
            <Card.Body>
              <Card.Title>{item.title}</Card.Title>
              <Card.Text>{item.description}</Card.Text>
            </Card.Body>
          </Card>
        </Link>
      ))}
    </div>
  );
}
