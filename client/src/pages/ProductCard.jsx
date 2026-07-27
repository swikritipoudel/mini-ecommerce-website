import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductCard = ({product}) => {
  const {addToCart} = useCart()


  return (
    <div>
      <div className="container">

       
        <Link to={`/product/${product._id}`}>
        <h2>{product.name}</h2>
      </Link>
        <img src={product.image} alt="No image" />
        <h3>${product.price}</h3>
        <button onClick={()=> {
          console.log("Button clicked")
          addToCart(product)}}>Add to Cart</button>
        </div>
    </div>
    
   

  )
  console.log(product.name);
}

export default ProductCard