import React, { useContext, useState } from "react";
import product from "../../images/assets";
import { cartIcondark } from "../../images/assets";
import { StoreContext } from "../../context/Context";

export default function ProductBody() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const {
    addToCart,
    removeFromCartAtOnce,
    decreaseQuantity,
    getProductQuantity,
    cartItems,
  } = useContext(StoreContext);
  return (
    <div className="main grid grid-cols-2 justify-items-center items-center">
      <div className="left-div flex flex-col gap-5">
        <div className="img-div">
          <img
            src={product.images[selectedIndex].mainImg}
            className="md:max-w-86 md:rounded-lg"
          />
        </div>
        <div className="thumbnails flex items-center gap-5">
          {product.images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`thumb-img-div max-w-18 relative cursor-pointer ${selectedIndex === index ? "border-2 border-orange rounded-lg" : ""}`}
            >
              <img
                src={image.thumbnail}
                className="thumb-img w-full rounded-lg"
              />
              <div
                className={
                  selectedIndex === index
                    ? "overlay absolute left-0 top-0 h-full w-full rounded-lg bg-white opacity-50"
                    : ""
                }
              ></div>
            </div>
          ))}
        </div>
      </div>
      <div className="right-div">
        <span className="font-medium text-sm text-dark-grayish-blue mb-4">
          SNEAKER COMPANY
        </span>
        <h2 className="font-bold text-2xl text-black">
          Fall Limited Edition Sneakers
        </h2>
        <p className="font-medium text-grayish-blue">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they'all withstand everything
          the weather can offer.
        </p>
        <div className="display-price-div flex items-center gap-4">
          <span className="price font-bold text-xl">$ 125.00</span>
          <span className="text-center text-xs text-white bg-black rounded-md py-1 px-1.5">
            50%
          </span>
        </div>
        <span className="main-price-div text-xs line-through font-medium text-dark-grayish-blue">
          $200.00
        </span>
        <div className="buttons flex items-center gap-2">
          <div className="counter flex items-center justify-between font-medium text-lg bg-light-grayish-blue rounded-lg px-1.5 py-0.5 w-32">
            <button onClick={() => decreaseQuantity(prod)} className="minus text-orange text-center cursor-pointer hover:text-orange/50">
              -
            </button>
            <span className="number text-black text-center text-sm">0</span>
            <button
              onClick={() => increaseQuantity(product.id)}
              className="plus text-orange text-center cursor-pointer hover:text-orange/50"
            >
              +
            </button>
          </div>
          <button className="add-to-cart flex justify-center items-center gap-3 text-dark-blue bg-orange px-8 py-2.5 rounded-lg cursor-pointer transition-all hover:bg-orange/50">
            <img src={cartIcondark} className="w-4" />
            <span
              onClick={() => addToCart(product)}
              className="text-dark-blue font-semibold text-sm"
            >
              Add to cart
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
