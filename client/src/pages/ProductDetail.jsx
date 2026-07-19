import { useParams } from "react-router-dom";
import { products } from "../data/products";

function ProductDetail(){
    const {id} = useParams()
    const product = products.find((p) => p.id === Number(id))

    if (!product){
        return <h2>Product not found</h2>
    }
 
    return (
        <div>
        <h2>{product.name}</h2>
        <img src={product.image} alt="No image" />
        <h3>Price: ${product.price}</h3>
        <p>{product.description}</p>
        </div>
    )
}

export default ProductDetail