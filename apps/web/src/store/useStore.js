import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],

      addToCart: (product, size, color) => {
        const cart = get().cart;
        const existingItem = cart.find(
          (item) =>
            item.id === product.id &&
            item.selectedSize === size &&
            item.selectedColor === color,
        );

        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.id === product.id &&
              item.selectedSize === size &&
              item.selectedColor === color
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          set({
            cart: [
              ...cart,
              {
                ...product,
                selectedSize: size,
                selectedColor: color,
                quantity: 1,
              },
            ],
          });
        }
      },

      removeFromCart: (productId, size, color) => {
        set({
          cart: get().cart.filter(
            (item) =>
              !(
                item.id === productId &&
                item.selectedSize === size &&
                item.selectedColor === color
              ),
          ),
        });
      },

      updateQuantity: (productId, size, color, quantity) => {
        set({
          cart: get().cart.map((item) =>
            item.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
              ? { ...item, quantity: Math.max(1, quantity) }
              : item,
          ),
        });
      },

      toggleWishlist: (product) => {
        const wishlist = get().wishlist;
        const isWishlisted = wishlist.find((item) => item.id === product.id);
        if (isWishlisted) {
          set({ wishlist: wishlist.filter((item) => item.id !== product.id) });
        } else {
          set({ wishlist: [...wishlist, product] });
        }
      },

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "exit-store-storage",
    },
  ),
);
