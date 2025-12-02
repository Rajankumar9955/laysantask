

import { configureStore } from "@reduxjs/toolkit";
import myReducer from "./cardSlice"
import myWishlist from "./wishlistSlice";




import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const persistConfig = {
    key: 'root',
    storage,
  }
const addtocart = persistReducer(persistConfig, myReducer)
const  addtowishlist= persistReducer(persistConfig, myWishlist)

const store=configureStore({
    reducer:{
        mycart:addtocart,
        wishlist:addtowishlist,
    }
})
export default store
export const persistore=persistStore(store);



