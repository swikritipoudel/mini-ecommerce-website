import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({product}) => {
  return (
    <div>
      <div className="container">

      
        <Link to={`/product/${product.id}`}>
        <h2>{product.name}</h2>
      </Link>
        <img src={product.image} alt="No image" />
        <h3>{product.price}</h3>
        <p>{product.description}</p>
        </div>
    </div>
    
  )
}

export default ProductCard