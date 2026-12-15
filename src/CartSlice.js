
import { createSlice, nanoid } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    orders: [],
  },

  reducers: {

    // ADD ITEM TO CART
    addToCart: {
      reducer: (state, action) => {
        const newItem = action.payload;

        const existingItem = state.items.find(
          (item) => item.id === newItem.id
        );

        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          state.items.push({
            ...newItem,
            quantity: 1,
          });
        }
      },

      prepare: (product) => ({
        payload: {
          ...product,
          id: product.id || nanoid(),
        },
      }),
    },

    // REMOVE ITEM
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(
            (item) => item.id !== action.payload
          );
        }
      }
    },

    // CLEAR CART
    clearCart: (state) => {
      state.items = [];
    },

    // PLACE ORDER
    placeOrder: (state) => {
      if (state.items.length > 0) {
        const total = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );

        state.orders.push({
          items: [...state.items],
          total: total,
          date: new Date().toLocaleString(),
        });

        state.items = [];
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  placeOrder,
} = CartSlice.actions;

export default CartSlice.reducer;
