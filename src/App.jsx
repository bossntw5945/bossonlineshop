import React from 'react'
import products from './data/products'
import ProductCard from './components/ProductCard';

const App = () => {
  return (
    <div className='container'>
      <h1 className='title'> Vintage shop</h1>
      <p className='subtitle'>show Products</p>


      <div className='product-list'>
        {products.map((prod)=>(
          <ProductCard
          key={prod.id}
          name={prod.name}
          price={prod.price}
          categoey={prod.categoey}
          image={prod.image}
          />
        ))}
      </div>
    </div>
  )
}

export default App
