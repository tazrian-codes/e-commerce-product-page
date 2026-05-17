// components/Products/Products.jsx
import { useContext } from 'react'
import products from '../../images/assets'
import ProductCard from '../ProductCard/ProductCard'
import { StoreContext } from '../../context/Context'

export default function Products() {
  const {setCartOpen} = useContext(StoreContext)
  return (
    <div onClick={(e) => {e.stopPropagation();setCartOpen(false)}} >
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}