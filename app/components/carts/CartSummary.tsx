import {useAppDispatch, useAppSelector} from "@/lib/hooks";
import {
    decreaseQuantity,
    increaseQuantity,
    removeFromCart,
    selectCartItem, selectCartItemCount,
    selectCartTotal
} from "@/lib/features/cart/cartSlice";

export default function CartSummary(){
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItem);
    const total = useAppSelector(selectCartTotal);
    const itemsCount = useAppSelector(selectCartItemCount);

    const increaseQtyHandler = (id:string) => {
        dispatch(increaseQuantity(id))
    }
    const decreaseQtyHandler = (id:string) => {
        dispatch(decreaseQuantity(id))
    }

    const removeFromCartHandler = (id:string) => {
        dispatch(removeFromCart(id))
    }

    return (
        <div>
            <h3>Cart items
                <span>({itemsCount})</span>
            </h3>
            {
                items.map(item => (
                    <div key={item.id}>
                        {item.name} Qty - {item.quantity}
                        <button onClick={()=>increaseQtyHandler(item.id)}>+</button>
                        <button onClick={()=>decreaseQtyHandler(item.id)}>-</button>
                        <button onClick={()=>removeFromCartHandler(item.id)}>Remove</button>
                    </div>
                ))
            }
            <strong>Total: ${total.toFixed(2)}</strong>
        </div>
    )
}