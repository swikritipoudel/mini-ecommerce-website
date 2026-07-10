import { createContext, useState, useContext } from "react";

const CartContext = createContext()

export function CartProvider({children}){
    const [cartItems, setcartItems] = useState([])

    function addToCart(product){
        setcartItems((prev)=>[...prev, product])
    }

    return (
        <CartContext.Provider value= {{ cartItems, addToCart}}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart(){
    return useContext(CartContext)
}