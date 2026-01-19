import { configureStore } from '@reduxjs/toolkit'
import productReducer from './slices/productSlice'


export const makeStore = () => {
  return configureStore({
    reducer: {
        product:productReducer
    }
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']