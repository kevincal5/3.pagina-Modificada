import '../estilos/autor.css';

function Autor() {
  // Datos del autor
  const nombreAutor = "Elena";
  const apellidoAutor = "García";
  const aficionesAutor = [
    "Diseño Web y UI/UX",
    "Fotografía de naturaleza",
    "Practicar senderismo",
    "Aprender nuevos idiomas"
  ];

  return (
    <>
      <section className="Autor">
        <h2>
          Acerca del Autor
        </h2>

        <div>
          <p>
            <strong>Nombre:</strong> {nombreAutor}
          </p>
          <p>
            <strong>Apellido:</strong> {apellidoAutor}
          </p>
        </div>

        <h3>Pasiones y Aficiones:</h3>
        <ul>
          {aficionesAutor.map((aficion, index) => (
            <li key={index}>
              {aficion}
            </li>
          ))}
        </ul>

      </section>
    </>
  );
}

export default Autor;