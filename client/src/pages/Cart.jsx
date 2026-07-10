import { useCart } from "../context/CartContext";

function Cart(){
    const {cartItems} = useCart()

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
                        </div>
                    </div>
                )})
            )}
    </div>
    )
}

export default Cart