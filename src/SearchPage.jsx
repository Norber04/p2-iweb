import Lista from "./Lista.jsx";

export default function SearchPage(props) {
  return (
    <div>
      <h2 id="catálogo">catálogo</h2>
      <input
        type="text"
        id="filtro"
        value={props.contenido}
        onChange={(e) => props.setContenido(e.target.value)}
        placeholder="Texto a buscar"
      />
      <button id="buscador" onClick={() => props.callServer()}>
        Buscar
      </button>

      {props.theproducts && <Lista theproducts={props.theproducts} />}
    </div>
  );
}
