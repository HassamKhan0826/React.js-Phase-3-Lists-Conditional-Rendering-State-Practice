import React from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'

function App() {
  // Initial products data
  const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Headphones", price: 100 },
    { id: 3, name: "Keyboard", price: 50 }
  ]

  return (
    <div className="app">
      <div className="app-container">
        <Header />
        <ProductList products={products} />
      </div>
    </div>
  )
}

export default App