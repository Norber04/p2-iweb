export default function Lista(props) {
  return (
    <div id="productosresultados">
      <ul>
        {props.theproducts.map((item) => {
          return (
            <li className="miproducto" key={item.id}>
              <p>
                <img src={item.thumbnail} alt={item.title} />
              </p>
              <p>
                <b>{item.title}</b>
              </p>
              <p>{item.description}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
