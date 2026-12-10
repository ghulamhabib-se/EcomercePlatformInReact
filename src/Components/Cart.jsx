import { useContext } from "react";
import CartCountContext from "../Context/CartCountContext";
function Cart()
{
    const[count, setCount] = useContext(CartCountContext);
    return(
        <div className="flex gap-2 items-center justify-center p-2 text-xl rounded-lg bg-amber-500">
            <h1>Cart</h1>
            <span>{count}</span>
        </div>
    )
}
export default Cart;