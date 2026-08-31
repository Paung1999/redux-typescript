'use client'
import {Product} from "@/util/typesDemo";
import {useAppDispatch, useAppSelector} from "@/lib/hooks";
import {addToCart, selectCartItem} from "@/lib/features/cart/cartSlice";
import CartSummary from "@/app/components/carts/CartSummary";

const products:Product[] = [
    {
        id: '1',
        name: 'Apple',
        price: 99,
    },
    {
        id: '2',
        name: 'Orange',
        price: 50
    },
    {
        id: '3',
        name: 'Banana',
        price: 30
    },
    {
        id: '4',
        name: 'Avocado',
        price: 50
    }
]

export default function ProductsPage(){
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItem);

    const addToCartHandler = (product:Product) => {
        dispatch(addToCart(product));
    }

    return(
        <>
            <div>
                {
                    products.map(product => (
                        <div>
                            <div key={product.id}>
                                {product.name}
                            </div>
                            <button onClick={()=>addToCartHandler(product)}>Add to cart</button>
                        </div>
                    ))
                }
            </div>
            <div>
                { items && <CartSummary/>}
            </div>
        </>
    )
}