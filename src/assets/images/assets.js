import productImg1 from './image-product-1.jpg';
import productOneThumb from './image-product-1-thumbnail.jpg';

import productImg2 from './image-product-2.jpg';
import productTwoThumb from './image-product-2-thumbnail.jpg'

import productImg3 from './image-product-3.jpg';
import productThreeThumb from './image-product-3-thumbnail.jpg'

import productImg4 from './image-product-4.jpg';
import productFourThumb from './image-product-4-thumbnail.jpg'

import cartIcondark from './icon-cart-dark.svg'


let product = {
  id: 1,
  images: [
    {
      thumbnail: productOneThumb,
      mainImg: productImg1,
    },
    {
      thumbnail: productTwoThumb,
      mainImg: productImg2,
    },
    {
      thumbnail: productThreeThumb,
      mainImg: productImg3,
    },
    {
      thumbnail: productFourThumb,
      mainImg: productImg4,
    },
  ]
}

export { cartIcondark };
export default product;
