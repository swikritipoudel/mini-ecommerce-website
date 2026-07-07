import React from 'react'


const ProductCard = ({product}) => {
  return (
    <div>
      <div className="container">

      
        <h2>{product.name}</h2>
        <img src={product.image} alt="No image" />
        <h3>{product.price}</h3>
        <p>{product.description}</p>
        </div>
    </div>
    
  )
}

export default ProductCard