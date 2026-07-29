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
        setcartItems((prev) => {
        const existing = prev.find((item)=> item._id === product._id)

        if(existing){
            return prev.map((item)=>
            item._id === product._id ?
            {...item, quantity: item.quantity+1}
            :item   
            )
        }

        return [...prev, {...product, quantity:1}]
        })
    }

    function removeFromCart(productId){
        setcartItems((prev)=> prev.filter((item) => item._id !== productId))
    }

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart(){
    return useContext(CartContext)
}