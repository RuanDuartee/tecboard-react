import "./campo-de-formulario.estilos.css";

export function CampoDeFomulario({ children }) {
  return <fieldset className="campo-form">{children}</fieldset>;
}
