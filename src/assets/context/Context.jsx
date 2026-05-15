import { createContext, useState } from "react";
import products from "../images/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (productID) => {
    setCartItems((prev) => {
      const existingItems = prev.find((item) => item.id === productID)

      if (existingItems) {
        const updatedItem = prev.map((item) => 
          item.id === productID
            ? {...item, quantity: item.quantity + 1} 
            : item
        )
        setCartItems(updatedItem)
      } else {
        const product = products.find(p=>p.id === productID)
        setCartItems([...prev, {...product, quantity: 1}])
      }
    })
  };

  const removeFromCartAtOnce = (productID) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productID));
  };

  const increaseQuantity = (productID) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productID
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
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

  const getTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCartAtOnce,
        increaseQuantity,
        decreaseQuantity,
        getProductQuantity,
        getTotalQuantity,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;