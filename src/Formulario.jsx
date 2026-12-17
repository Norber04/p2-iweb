export default function Formulario(props) {
  return (
    <div>
      <input
        type="text"
        id="filtro"
        value={props.query}
        onChange={(e) => props.setQuery(e.target.value)}
        placeholder="Texto a buscar"
      />

      <button id="buscador" onClick={props.buscar}>
        Buscar
      </button>

      <select
        id="miselector"
        value={props.categoria}
        onChange={(e) => props.cambiarCategoria(e.target.value)}
      >
        <option value="All">All</option>
        {props.categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
