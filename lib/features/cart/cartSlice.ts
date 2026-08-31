import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {CartItem, Product} from "@/util/typesDemo";


interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: (create) => ({
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find((item)=> item.id == action.payload.id);

            if(existingItem){
                existingItem.quantity += 1; //immer lets you mutate directly
            }else{
                state.items.push({...action.payload, quantity:1});
            }
        },
        removeFromCart: (state,action:PayloadAction<string>) => {
            state.items = state.items.filter(item=> item.id !== action.payload)
        },
        increaseQuantity: (state, action: PayloadAction<string>) => {
            const item = state.items.find(item => item.id == action.payload);
            if(item){
                item.quantity  += 1;
            }
        },
        decreaseQuantity: (state,action:PayloadAction<string>)=> {
            const item = state.items.find(item => item.id == action.payload);
            if(item){
                if(item.quantity >1){
                    item.quantity -= 1;
                }else{
                    state.items = state.items.filter((i) => i.id !== action.payload)
                }
            }
        },
        clearCart: (state)=>{
            state.items= []
        }
    }),
    selectors: {
        selectCartItem: (state) => state.items,
        selectCartTotal: (state) => state.items.reduce((total,item)=> total + item.price * item.quantity,0),
        selectCartItemCount: (state) => state.items.reduce((count,item)=> count + item.quantity,0)
    }
});

export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,clearCart} = cartSlice.actions;
export const {selectCartItem,selectCartItemCount,selectCartTotal} = cartSlice.selectors;
