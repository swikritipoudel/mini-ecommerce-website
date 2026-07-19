import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext()

export function CartProvider({children}){
    const [cartItems, setcartItems] = useState(()=>{
    const stored =  localStorage.getItem('cartItems')
    return stored ? JSON.parse(stored) : []
    })

     useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

    function addToCart(product){
        setcartItems((prev)=>[...prev, product])
    }

    return (
        <CartContext.Provider value={{ cartItems, addToCart }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart(){
    return useContext(CartContext)
}