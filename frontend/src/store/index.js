import { configureStore } from "@reduxjs/toolkit";
import themeSlice from './slices/themeSlice.js';
import authReducer from './slices/authSlice.js';
import { setupListeners } from "@reduxjs/toolkit/query";
import { api } from "./services/api.js";

const store = configureStore({
    reducer: {
        theme: themeSlice,
        auth: authReducer,
        [api.reducerPath]: api.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({immutableCheck: false,}).concat(api.middleware)
    ,
    devTools: true
});

setupListeners(store.dispatch)
export default store;