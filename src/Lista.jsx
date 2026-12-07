import { Card } from "react-bootstrap";

export default function Lista(props) {
  return (
    <div id="productosresultados">
      {props.theproducts.map((item) => (
        <Card className="miproducto" key={item.id}>
          <Card.Img variant="top" src={item.thumbnail} />
          <Card.Body>
            <Card.Title>{item.title}</Card.Title>
            <Card.Text>{item.description}</Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
