"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type CartProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  stock: number;
};

export type CartItem = CartProduct & {
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];

  cartCount: number;

  cartTotal: number;

  addToCart: (
    product: CartProduct,
    quantity: number
  ) => void;

  updateQuantity: (
    productId: number,
    quantity: number
  ) => void;

  removeFromCart: (
    productId: number
  ) => void;

  clearCart: () => void;

  getQuantityInCart: (
    productId: number
  ) => number;

  getAvailableStock: (
    productId: number,
    realStock: number
  ) => number;
};

const CartContext =
  createContext<CartContextValue | null>(
    null
  );

const STORAGE_KEY =
  "brothers-tcg-cart";

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] =
    useState<CartItem[]>([]);

  const [loaded, setLoaded] =
    useState(false);

  /* ============================= */
  /* CARGAR LOCALSTORAGE           */
  /* ============================= */

  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(
          STORAGE_KEY
        );

      if (saved) {
        const parsed =
          JSON.parse(saved) as CartItem[];

        setItems(parsed);
      }
    } catch (error) {
      console.error(
        "Error cargando carrito:",
        error
      );
    } finally {
      setLoaded(true);
    }
  }, []);

  /* ============================= */
  /* GUARDAR LOCALSTORAGE          */
  /* ============================= */

  useEffect(() => {
    if (!loaded) {
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch (error) {
      console.error(
        "Error guardando carrito:",
        error
      );
    }
  }, [items, loaded]);

  /* ============================= */
  /* CANTIDAD YA EN CARRITO        */
  /* ============================= */

  function getQuantityInCart(
    productId: number
  ) {
    const item =
      items.find(
        (cartItem) =>
          cartItem.id === productId
      );

    return item?.quantity ?? 0;
  }

  /* ============================= */
  /* STOCK DISPONIBLE              */
  /* ============================= */

  function getAvailableStock(
    productId: number,
    realStock: number
  ) {
    const quantityInCart =
      getQuantityInCart(productId);

    return Math.max(
      realStock - quantityInCart,
      0
    );
  }

  /* ============================= */
  /* AGREGAR                       */
  /* ============================= */

  function addToCart(
    product: CartProduct,
    quantity: number
  ) {
    const safeRequestedQuantity =
      Math.max(
        1,
        Math.floor(quantity)
      );

    if (
      product.stock <= 0 ||
      safeRequestedQuantity <= 0
    ) {
      return;
    }

    setItems((current) => {
      const existing =
        current.find(
          (item) =>
            item.id === product.id
        );

      if (existing) {
        const remainingStock =
          Math.max(
            product.stock -
              existing.quantity,
            0
          );

        if (remainingStock === 0) {
          return current;
        }

        const amountToAdd =
          Math.min(
            safeRequestedQuantity,
            remainingStock
          );

        return current.map(
          (item) =>
            item.id === product.id
              ? {
                  ...item,

                  stock:
                    product.stock,

                  quantity:
                    item.quantity +
                    amountToAdd,
                }
              : item
        );
      }

      const amountToAdd =
        Math.min(
          safeRequestedQuantity,
          product.stock
        );

      return [
        ...current,
        {
          ...product,

          quantity:
            amountToAdd,
        },
      ];
    });
  }

  /* ============================= */
  /* ACTUALIZAR CANTIDAD           */
  /* ============================= */

  function updateQuantity(
    productId: number,
    quantity: number
  ) {
    setItems((current) =>
      current.map((item) => {
        if (
          item.id !== productId
        ) {
          return item;
        }

        const integerQuantity =
          Math.floor(quantity);

        const safeQuantity =
          Math.max(
            1,
            Math.min(
              integerQuantity,
              item.stock
            )
          );

        return {
          ...item,

          quantity:
            safeQuantity,
        };
      })
    );
  }

  /* ============================= */
  /* ELIMINAR                      */
  /* ============================= */

  function removeFromCart(
    productId: number
  ) {
    setItems((current) =>
      current.filter(
        (item) =>
          item.id !== productId
      )
    );
  }

  /* ============================= */
  /* VACIAR                        */
  /* ============================= */

  function clearCart() {
    setItems([]);
  }

  /* ============================= */
  /* TOTAL UNIDADES                */
  /* ============================= */

  const cartCount =
    items.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

  /* ============================= */
  /* TOTAL PRECIO                  */
  /* ============================= */

  const cartTotal =
    items.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );

  return (
    <CartContext.Provider
      value={{
        items,

        cartCount,

        cartTotal,

        addToCart,

        updateQuantity,

        removeFromCart,

        clearCart,

        getQuantityInCart,

        getAvailableStock,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart debe estar dentro de CartProvider"
    );
  }

  return context;
}