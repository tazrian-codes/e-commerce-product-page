import './output.css'
import Navbar from './assets/components/Navbar/Navbar'
import './index.css'
import ProductBody from './assets/components/ProductBody/ProductBody'
import CartPage from './assets/components/CartPage/CartPage'

function App() {
  return (
    <div className='min-h-screen font-family-kumbh-sans md:px-16 lg:px-42 md:py-6'>
      <Navbar />
      <CartPage />
      <div className="line hidden md:block mt-6 mb-16 w-full h-px bg-grayish-blue"></div>
      <ProductBody />
    </div>
  )
}

export default App
