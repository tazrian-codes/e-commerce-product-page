import { createContext, useState } from "react";
import products from "../images/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [imgOpen, setImgOpen] = useState(false);

  const resetQuantity = () => {
    setQuantity(0)
  }
  const addToCart = (productID) => {
    setCartItems((prev) => {
      const existingItems = prev.find((item) => item.id === productID)

      if (existingItems) {
        const updatedItem = prev.map((item) => 
          item.id === productID
            ? {...item, quantity: item.quantity + quantity} 
            : item
        )
        setCartItems(updatedItem)
      } else {
        const product = products.find(p=>p.id === productID)
        setCartItems([...prev, {...product, quantity: quantity}])
      }
    })
    resetQuantity()
  };

  const removeFromCartAtOnce = (productID) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productID));
  };

  const increaseQuantity = () => {
    setQuantity(quantity+1)
  };

  const decreaseQuantity = () => {
    if(quantity>0){
      setQuantity(quantity-1)
    }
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
        quantity,
        setQuantity,
        cartOpen,
        setCartOpen,
        imgOpen,
        setImgOpen
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;