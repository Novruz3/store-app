import { products } from "@/assets/products";
import { loadFromLocalStorage, saveToLocalStorage } from "@/lib/utils";
import { IProduct } from "@/types/IProduct";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

if (typeof window !== "undefined" && !localStorage.getItem("products")) {
  saveToLocalStorage(products);
}

const initialState = {
  data: loadFromLocalStorage() as IProduct[],
};

const Product = createSlice({
  name: "Product",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<IProduct>) => {
      state.data.unshift(action.payload);
      saveToLocalStorage(state.data);
    },
    removeProduct: (state, action: PayloadAction<number | string>) => {
      const updated = state.data.filter(
        (item: IProduct) => item.id !== action.payload
      );
      state.data = updated;
      saveToLocalStorage(state.data);
    },
    editProduct: (state, action: PayloadAction<IProduct>) => {
      const index = state.data.findIndex(
        (item: IProduct) => item.id === action.payload.id
      );
      if (index !== -1) {
        state.data[index] = action.payload;
        saveToLocalStorage(state.data);
      }
    },
    toggleLike: (state, action: PayloadAction<number | string>) => {
      const index = state.data.findIndex(
        (item: IProduct) => item.id === action.payload
      );
      if (index !== -1) {
        state.data[index].isLiked = !state.data[index].isLiked;
        saveToLocalStorage(state.data);
      }
    },
  },
});

export const { addProduct, removeProduct, editProduct, toggleLike } =
  Product.actions;
export default Product.reducer;
