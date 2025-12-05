import { useState } from 'react';
import '../estilos/menu.css';
import { Link } from 'react-router-dom';

function Menu({ total, productos, setProductos, setTotal }) {
    // Estado para controlar la visibilidad del carrito desplegable
    const [isOpen, setIsOpen] = useState(false);
    const productosMenu = new Set(productos)
    let numProductos = productos.length

    // Función simple para alternar el estado (abrir/cerrar)
    const toggleCarrito = () => {
        setIsOpen(!isOpen);
    };

    const conteoProductos = productos.reduce((acc, item) => {
        acc[item.nombre] = (acc[item.nombre] || 0) + 1;
        return acc;
    }, {});

    function borrarProducto(ProductoABorrar) {
        // 1. Encontrar el índice del primer producto con ese nombre
        const indiceABorrar = productos.findIndex(
            (item) => item.nombre === ProductoABorrar.nombre
        );

        // 2. Comprobar si se encontró el producto (el índice no es -1)
        if (indiceABorrar !== -1) {

            // 3. Crear una copia del array de productos
            const nuevoArrayProductos = [...productos];

            // 4. Usar splice para eliminar *solo un* elemento en ese índice
            nuevoArrayProductos.splice(indiceABorrar, 1);

            // 5. Actualizar el estado con el nuevo array
            setProductos(nuevoArrayProductos);

            // OPCIONAL: Si también gestionas el total directamente en el componente
            setTotal(total - ProductoABorrar.precio);
        }
        // Si no se encuentra, simplemente no se hace nada
    }

    return (
        <>
            <div className="header-carrito">

                <div className="logo">
                    MiTienda
                </div>

                <nav>
                    {/* Enlace a la página principal (ListaImagenes) */}
                    <Link to="/">Inicio</Link>

                    {/* Enlace a la página del Autor */}
                    <Link to="/autor">Sobre el Autor</Link>

                    {/* (Puedes mantener información de Carrito si quieres) */}
                    <span>
                        Carrito ({productos.length} items) - Total: ${total.toFixed(2)}
                    </span>
                </nav>


                <div className="menu-carrito-container">

                    <div
                        className="menu-carrito"
                        onClick={toggleCarrito}
                    >
                        <span className="icono-carrito">🛒</span>
                        <span className="total-carrito">
                            Total: {numProductos} - {total.toFixed(2)} €
                        </span>
                    </div>


                    {/* El desplegable: usamos un estilo en línea para la visibilidad */}
                    <div
                        className="carrito-desplegable"
                        style={{ display: isOpen ? 'block' : 'none' }}
                    >

                        <div id="carrito-items-list">
                            {productos.length === 0 ? (
                                <div className="carrito-item-vacio">
                                    El carrito está vacío.
                                </div>
                            ) : (
                                Array.from(productosMenu).map((item, index) => (
                                    <div className="carrito-item" key={index} onDoubleClick={() => borrarProducto(item)}>
                                        <span className="carrito-item-name">{item.nombre} {`(x${conteoProductos[item.nombre]})`}</span>
                                        <span className="carrito-item-price">{item.precio} €</span>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="carrito-footer">
                            <span>TOTAL:</span>
                            <span id="desplegable-total-precio">{total.toFixed(2)} €</span>
                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}

export default Menu;