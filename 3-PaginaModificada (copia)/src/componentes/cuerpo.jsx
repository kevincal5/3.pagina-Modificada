import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import '../estilos/cuerpo.css'
import ServicioProductos from "../servicios/servicioProductos";


function Cuerpo({ total, setTotal, productos, setProductos }) {

    const [imageUrls, setImagesUrls] = useState([])

    useEffect(() => {
        ServicioProductos.getAll()
            .then((response) => {
                setImagesUrls(response.data);
            })
            .catch((error) => {
                alert(error)
            });
    }, []);

    function aumentarCantidad(precio, producto) {
        setTotal(total + precio)
        setProductos([...productos, producto])
    }

    return (
        <>
            <div className="contenido-pagina">
                <div className="seccion-productos">
                    <div className="product-list">
                        {imageUrls.map((item, index) => (
                            <div className="product-card" key={index}>
                                <Link to={`/producto/${item.id}`}>
                                    <img src={item.url} alt="imagen" className="product-image" />
                                </Link>
                                <h3 className="product-name">{item.nombre}</h3>
                                <p className="product-price">{item.precio} €</p>
                                <button className="buy-button" onClick={() => aumentarCantidad(item.precio, item)}>Añadir al carrito</button>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    )
}

export default Cuerpo