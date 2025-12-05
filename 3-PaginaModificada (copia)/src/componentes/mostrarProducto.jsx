import { useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import ServicioProductos from "../servicios/servicioProductos";
function DetalleComponente() { // Asumiendo que es un componente que recibe 'productos'
    const productoId = useParams().id
    const [infoProducto, setinfoProducto]=useState({id:'',url:'',nombre:'',precio:''})
    // Debes definir la función 'buscarProducto' en algún lugar o pasarla como prop.
    // Ejemplo: const buscarProducto = (id) => data.find(p => p.id === id); 

    useEffect(() => {
            ServicioProductos.getId(productoId)
                .then((response) => {
                    setinfoProducto(response.data)
                })
                .catch((error) => {
                    alert(error)
                });
        }, []);

    return (
        <>
            <img src={infoProducto.url} alt="imagen"/>
            <p>{infoProducto.url}</p>
            <p>El id del producto es {productoId}</p>
            <p>{infoProducto.nombre} - {infoProducto.precio}</p>
        </>
    );
}

export default DetalleComponente;