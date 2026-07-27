import React from 'react'
import ProductCard from './ProductCard'
import { getProducts } from '../services/productService'
// import { products } from '../data/products'

const Home = () => {

  const [products, setproducts] = useState([])
  const [loading, setloading] = useState(true)
  const [error, seterror] = useState(null)

  useEffect(() => {
    async function fetchProducts(){
      try{
        const data = await getProducts()
        setproducts(data)
      }

      catch(error){
        seterror(error.message)
      }

      finally{
        setloading(false)
      }
    }

    fetchProducts()
  }, [])

  if(loading) return <p>Loading products...</p>
  if(error) return <p>Error: {error}</p>
  


  return (
    <div className="main">{products.map((product)=>{
      return(
      <ProductCard key={product._id} product={product} />
      ) 
    })}</div>
  )
}

export default Home