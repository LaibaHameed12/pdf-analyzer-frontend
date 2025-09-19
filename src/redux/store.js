// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import { documentApi } from './slices/document/documentApi';
import documentReducer from './slices/document/documentSlice';

export const store = configureStore({
    reducer: {
        [documentApi.reducerPath]: documentApi.reducer,
        document: documentReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(documentApi.middleware),
});

export default store;
