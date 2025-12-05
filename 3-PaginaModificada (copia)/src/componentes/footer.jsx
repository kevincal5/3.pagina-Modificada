import '../estilos/footer.css'
function Pie({ setTotal, total, productos, setProductos }) {

    const productosFooter=new Set(productos)

    function borrarProducto(itemABorrar) {
        // Usamos el ID o una propiedad única para identificar el elemento
        const idABorrar = itemABorrar.nombre;

        // 1. Crear el nuevo array de productos
        // Usamos .filter() para crear un nuevo array que excluya el item que coincide con el ID
        const nuevosProductos = productos.filter(item => item.nombre !== idABorrar);

        const nuevoTotal = nuevosProductos.reduce((acumulador, producto) => {
            // Asegúrate de que el precio es un número (convertir si es necesario)
            const precio = parseFloat(producto.precio);
            return acumulador + (isNaN(precio) ? 0 : precio); // Suma segura
        }, 0);

        // 2. Actualizar el estado del array
        // Al actualizar 'productos', React automáticamente re-renderiza el JSX,
        // lo que hace que el elemento HTML del producto eliminado desaparezca.
        setTotal(nuevoTotal)
        setProductos(nuevosProductos);
    }

    return (
        <>
            <div className="container">

                {Array.from(productosFooter).map((item, index) => (
                    <div className="carrito-item" key={index}>

                        <span className="carrito-item-name">{item.nombre}</span>
                        <span className="carrito-item-price">{item.precio} €</span>

                        <button
                            className="eliminar-producto-btn"
                            onClick={() => borrarProducto(item)}
                        >
                            X
                        </button>
                    </div>
                ))}
            </div>

            <div className="carrito-total">
                Total: {total.toFixed(2)} €
            </div>


        </>
    )
}

export default Pie