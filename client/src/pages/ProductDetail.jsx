import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { getProductsById } from "../services/productService";




const [product, setProduct] = useState({})
const {id} = useParams()
// function ProductDetail(){
//     const {id} = useParams()
    
//     const product = products.find((p) => p.id === Number(id))

//     if (!product){
//         return <h2>Product not found</h2>
//     }

useEffect(() => {
  async function fetchProduct(){
    try{
        const data = await getProductsById(id)
        setProduct(data)
    }
    catch(error){
        console.log(error.message)
    }
}
fetchProduct()
}, [id])


    
  
    return (
        <div>
        <h2>{product.name}</h2>
        <img src={product.image} alt="No image" />
        <h3>Price: ${product.price}</h3>
        <p>{product.description}</p>
        </div>
    )


export default ProductDetail