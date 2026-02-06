import {configureStore} from '@reduxjs/toolkit';
import otherReducer from './slices/other';
import userReducer from './slices/user';
import cartReducer from './slices/cart';
import settingsReducer from './slices/settings';
import categoriesReducer from './slices/categories';
import homepageReducer from './slices/homepage';
import productListReducer from './slices/productList';
import searchReducer from './slices/searchSlice';
import settingsSliceReducer from './slices/settings.slice';


export const store = configureStore({
  reducer: {
    user: userReducer,
    other: otherReducer,
    cart: cartReducer,
    //settings: settingsReducer,
    categories: categoriesReducer,
    homepage: homepageReducer,
    productList: productListReducer,
    search: searchReducer,
    settings: settingsSliceReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export const getIsLoggedIn = (): boolean => {
  return store.getState().other.isLoggedIn;
};