import React from 'react'
import ProductCard from './ProductCard'
import { products } from '../data/products'

const Home = () => {
  return (
    <div className="main">{products.map((product)=>{
      return(
      <ProductCard key={product.id} product={product} />
      ) 
    })}</div>
  )
}

export default Home