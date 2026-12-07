import logo from "./assets/logo.png";

function Header() {
  return (
    <div id="cabecera">
      <img src={logo} className="logo" />
      <h3 id="mensaje">
        Bienvenido a la página de Norberto de los Rios Gutierrez
      </h3>
    </div>
  );
}

export default Header;
