import { configureStore } from "@reduxjs/toolkit"
import productReducer from './slice/productSlice'
import wishlistReducer from './slice/wishlistSlice'
import cartlist from './slice/cartSlice'
const store = configureStore({

    reducer: {
            product:productReducer,
            wishlist:wishlistReducer,
            cart:cartlist
    }
})
export default store