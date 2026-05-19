import { useContext } from "react";
import { StoreContext } from "../../context/Context";

export default function CartPage() {
  const { removeFromCartAtOnce, cartItems, cartOpen } =
    useContext(StoreContext);
  return (
    <div
      className={`absolute left-0 md:left-auto md:right-24 top-16 md:top-24 z-10 justify-center rounded-lg w-full md:w-80 md:shadow-2xl ${cartOpen ? "flex slide-down" : "hidden"}`}
    >
      <div className="cart w-[95%] p-3 rounded-lg bg-white">
        <h4 className="font-bold text-lg mb-5">Cart</h4>
        <div className="line w-full h-0.5 mb-2 bg-grayish-blue opacity-30"></div>
        {cartItems.length > 0 ? (
          cartItems.map((product) => (
            <div
              key={product.id}
              className="cart-items flex items-center gap-4"
            >
              <div className="left-div w-16">
                <img src={product.displayImg} className="rounded-lg" />
              </div>
              <div className="center-div">
                <div className="title-div">
                  <p>{product.title}</p>
                </div>
                <div className="others-div flex gap-3">
                  <p className="price-per-product">
                    {product.mainPrice -
                      (product.mainPrice * product.discount) / 100}
                  </p>
                  <p className="product-count">x{product.quantity}</p>
                  <p className="total">
                    {(product.mainPrice -
                      (product.mainPrice * product.discount) / 100) *
                      product.quantity}
                  </p>
                </div>
              </div>
              <div className="right-div">
                <img
                  onClick={() => removeFromCartAtOnce(product.id)}
                  src="/src/assets/images/icon-delete.svg"
                  className="cursor-pointer"
                />
              </div>
            </div>
          ))
        ) : (
          <div className="no-items h-24 flex justify-center items-center">
            <p className="text-xl text-grayish-blue">Cart is empty</p>
          </div>
        )}
        {cartItems.length > 0 ? (
          <div className="checkout bg-orange text-dark-blue font-bold text-center p-2 rounded-lg my-5">
            Checkout
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
