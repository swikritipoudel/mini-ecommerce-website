import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductsById } from "../services/productService";


function ProductDetail(){
const {id} = useParams()
const [product, setProduct] = useState(null)
const [loading, setloading] = useState(true)
const [error, seterror] = useState(null)

useEffect(() => {
  async function fetchProduct(){
    try{
        const data = await getProductsById(id)
        setProduct(data)
    }
    catch(error){
        seterror(error.message)
    }

    finally{
        setloading(false)
    }
}
fetchProduct()
}, [id])


if (loading) return <p>Loading...</p>
if (error) return <p>Error: {error}</p>
if (!product) return <p>Product not found!{error}</p>
    
  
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