import { useContext, useState } from "react";
import { previous, next } from "../../images/assets";
import { StoreContext } from "../../context/Context";

export default function ImgCard({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const { imgOpen, setImgOpen } = useContext(StoreContext);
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
    <div className={`relative hidden ${imgOpen ? "md:block" : ""}`}>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setImgOpen(false);
        }}
        className="fixed z-10 left-0 top-0 bg-black opacity-60 w-full h-screen"
      ></div>
      <div className="fixed z-20 left-125 -top-25 translate-1/2">
        <div className="content">
          <span
            onClick={() => setImgOpen(false)}
            className="block text-end m-2 font-medium text-3xl text-orange cursor-pointer"
          >
            x
          </span>
          <div className="left-div flex flex-col gap-5">
            <div className="img-div relative">
              <img
                key={selectedIndex}
                src={product.images[selectedIndex].mainImg}
                className={`md:w-84 md:rounded-lg ${slideDirection === "right" ? "slide-right" : "slide-left"}`}
              />
              <img
                onClick={goToPrevious}
                className={`absolute -left-8 top-1/2 -translate-y-1/2 bg-white px-5 py-4 ml-2 rounded-full transform transition-transform hover:-translate-x-1 cursor-pointer`}
                src={previous}
              />
              <img
                onClick={goToNext}
                className={`absolute -right-8 top-1/2 -translate-y-1/2 bg-white px-5 py-4 mr-2 rounded-full transform transition-transform hover:-translate-x-1 cursor-pointer`}
                src={next}
              />
            </div>
            <div className="thumbnails md:w-84 gap-5 hidden md:flex">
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
        </div>
      </div>
    </div>
  );
}
