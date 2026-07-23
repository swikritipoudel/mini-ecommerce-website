import { useCart } from "../context/CartContext";

function Cart(){
    const {cartItems, addToCart, removeFromCart} = useCart()

    return(
        <div className="cont">
            <h2>Your Cart</h2>
            {cartItems.length === 0? (
                <p>Your cart is empty</p>
            )
            :
            (
                cartItems.map((item,index)=>{
                    return(
                    <div key={index} className="cart">
                        <img src={item.image} alt="" /> 
                        <div className="text">
                        <h3>{item.name}</h3>
                        <p>${item.price}</p>
                        <button onClick={()=>addToCart(item)}>+</button>
                        <span> {item.quantity}</span>
                        <br />
                        <button onClick={()=>removeFromCart(item.id)}>Remove</button>
                        </div>
                    </div>
                )})
            )}
    </div>
    )
}

export default Cart