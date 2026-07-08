import Home from './pages/Home'
import ProductCard from './pages/ProductCard'
import ProductDetail from './pages/ProductDetail'
import { Routes, Route, Link } from 'react-router-dom'

function App() {

  return (
    <>
    <div>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/product/123">Sample Product</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </div>
    </>
  )
}

export default App
