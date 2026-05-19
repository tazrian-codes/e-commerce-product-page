// components/Products/Products.jsx
import { useContext } from "react";
import products from "../../images/assets";
import ProductCard from "../ProductCard/ProductCard";
import { StoreContext } from "../../context/Context";
import ImgCard from "../ImgCard/ImgCard";

export default function Products() {
  const { setCartOpen } = useContext(StoreContext);
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setCartOpen(false);
      }}
    >
      {products.map((product) => (
        <div key={product.id}>
          <ProductCard product={product} />
          <ImgCard product={product} />
        </div>
      ))}
    </div>
  );
}
