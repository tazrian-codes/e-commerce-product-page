import { useContext, useState } from "react";
import cartIcondark from "../../images/icon-cart-dark.svg";
import { next, previous } from "../../images/assets";
import { StoreContext } from "../../context/Context";

function ProductCard({product}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const {addToCart, quantity, setCartOpen, increaseQuantity, decreaseQuantity} = useContext(StoreContext)

  const goToPrevious = () => {
    setSelectedIndex(
      selectedIndex > 0 ? selectedIndex - 1 : product.images.length - 1,
    );
    setSlideDirection("left");
  };

  const goToNext = () => {
    setSelectedIndex(
      selectedIndex < product.images.length - 1 ? selectedIndex + 1 : 0,
    );
    setSlideDirection("right");
  };

  return (
    <div className="main grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-5">
      <div className="left-div flex flex-col gap-5">
        <div className="img-div-md hidden md:block">
          <img
            src={product.images[selectedIndex].mainImg}
            className="md:w-70 md:rounded-lg"
          />
        </div>
        <div className="img-div-sm block md:hidden relative">
          <img
            key={selectedIndex}
            src={product.images[selectedIndex].mainImg}
            className={`md:w-70 md:rounded-lg ${slideDirection === "right" ? "slide-right" : "slide-left"}`}
          />
          <img
            onClick={goToPrevious}
            className={`absolute left-0 top-1/2 -translate-y-1/2 bg-white px-5 py-4 ml-2 rounded-full transform transition-transform hover:-translate-x-1`}
            src={previous}
          />
          <img
            onClick={goToNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 bg-white px-5 py-4 mr-2 rounded-full transform transition-transform hover:-translate-x-1`}
            src={next}
          />
        </div>
        <div className="thumbnails md:w-70 gap-5 hidden md:flex">
          {product.images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`thumb-img-div relative cursor-pointer ${selectedIndex === index ? "border-2 border-orange rounded-lg" : ""}`}
            >
              <img src={image.thumbnail} className="thumb-img rounded-lg" />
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
      <div className="right-div flex flex-col px-5 md:px-0">
        <span className="font-medium md:text-md text-dark-grayish-blue mb-2">
          {product.company}
        </span>
        <h2 className="font-bold md:text-2xl text-black mb-5">
          {product.title}
        </h2>
        <p className="font-medium md:text-md text-grayish-blue mb-2">
          {product.description}
        </p>
        <div className="display-price-div flex items-center gap-4 mb">
          <span className="price font-bold text-xl">$ {product.mainPrice-((product.mainPrice*product.discount)/100)}</span>
          <span className="text-center text-xs text-white bg-black rounded-md py-1 px-1.5">
            {product.discount}%
          </span>
        </div>
        <span className="main-price-div text-sm line-through font-medium text-dark-grayish-blue mb-4">
          ${product.mainPrice}
        </span>
        <div className="buttons flex flex-col md:flex-row w-full items-center gap-2">
          <div className="counter flex items-center justify-between font-medium text-lg bg-light-grayish-blue rounded-lg p-4 md:px-1.5 md:py-0.5 min-h-10 w-full md:w-32">
            <button
              className="minus text-orange text-center cursor-pointer hover:text-orange/50"
              onClick={() => decreaseQuantity()}
            >
              -
            </button>
            <span className="number text-black text-center text-sm">
              {quantity}
            </span>
            <button
              onClick={() => increaseQuantity()}
              className="plus text-orange text-center cursor-pointer hover:text-orange/50"
            >
              +
            </button>
          </div>
          <button onClick={(e) => {e.stopPropagation();addToCart(product.id);setCartOpen(true)}} disabled={quantity===0} className={`add-to-cart flex justify-center items-center gap-3 text-dark-blue bg-orange rounded-lg cursor-pointer transition-all hover:bg-orange/50 p-4 min-h-10 md:px-1.5 md:py-0.5 w-full md:w-32 disabled:opacity-50 disabled:cursor-not-allowed`}>
            <img src={cartIcondark} className="w-4" />
            <span className="text-dark-blue font-semibold text-sm">
              Add to cart
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
