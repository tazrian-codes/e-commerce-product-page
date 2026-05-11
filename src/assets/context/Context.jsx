import { createContext, useState } from "react";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItems = prev.find((item) => item.id === product.id)

      if (existingItems) {
        return prev.map((item) => 
        item.id === product.id ? {...item, quantity: item.quantity+1} : item)
      } else {
        return [...prev, {
          id: product.id,
          quantity:1,
          images: product.images
        }]
      }
    })
  };

  const removeFromCartAtOnce = (productID) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productID));
  };


  const decreaseQuantity = (productID) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productID
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const getProductQuantity = (productID) => {
    const item = cartItems.find((item) => item.id === productID);
    return item ? item.quantity : 0;
  };


  return (
    <StoreContext.Provider
      value={{
        addToCart,
        removeFromCartAtOnce,
        decreaseQuantity,
        getProductQuantity,
        cartItems,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
