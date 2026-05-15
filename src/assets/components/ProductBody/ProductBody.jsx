// components/Products/Products.jsx
import products from '../../images/assets'
import ProductCard from '../ProductCard/ProductCard'

export default function Products() {
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}