import { useContext } from "react";
import cartIcondark from "../../images/icon-cart-dark.svg";
import { StoreContext } from "../../context/Context";
import DisplayImg from "../DisplayImg/DisplayImg";

function ProductCard({ product }) {
  const {
    addToCart,
    quantity,
    setCartOpen,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(StoreContext);

  return (
    <div className="main grid grid-cols-1 md:grid-cols-2 gap-5">
      <DisplayImg product={product} />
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
          <span className="price font-bold text-xl">
            $ {product.mainPrice - (product.mainPrice * product.discount) / 100}
          </span>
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
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id);
              setCartOpen(true);
            }}
            disabled={quantity === 0}
            className={`add-to-cart flex justify-center items-center gap-3 text-dark-blue bg-orange rounded-lg cursor-pointer transition-all hover:bg-orange/50 p-4 min-h-10 md:px-1.5 md:py-0.5 w-full md:w-32 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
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
