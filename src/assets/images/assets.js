// data/products.js
import productImg1 from "./image-product-1.jpg";
import productImg2 from "./image-product-2.jpg";
import productImg3 from "./image-product-3.jpg";
import productImg4 from "./image-product-4.jpg";

import productThumb1 from "./image-product-1-thumbnail.jpg";
import productThumb2 from "./image-product-2-thumbnail.jpg";
import productThumb3 from "./image-product-3-thumbnail.jpg";
import productThumb4 from "./image-product-4-thumbnail.jpg";

import previous from "./icon-previous.svg";
import next from "./icon-next.svg";

const products = [
  {
    id: 1,
    company: "SNEAKER COMPANY",
    title: "Fall Limited Edition Sneakers",
    description:
      "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
    mainPrice: 200,
    discount: 25,
    displayImg: productImg1,
    images: [
      { thumbnail: productThumb1, mainImg: productImg1 },
      { thumbnail: productThumb2, mainImg: productImg2 },
      { thumbnail: productThumb3, mainImg: productImg3 },
      { thumbnail: productThumb4, mainImg: productImg4 },
    ],
  },
];

export { previous, next };

export default products;
