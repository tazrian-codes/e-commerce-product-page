import { useContext, useState } from "react";
import { next, previous } from "../../images/assets";
import { StoreContext } from "../../context/Context";

export default function DisplayImg({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const {setImgOpen} = useContext(StoreContext)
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
    <div className="left-div flex flex-col gap-5">
      <div className="img-div-md hidden md:block">
        <img
        onClick={() => setImgOpen(true)}
          src={product.images[selectedIndex].mainImg}
          className="md:w-70 md:rounded-lg cursor-pointer"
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
  );
}
