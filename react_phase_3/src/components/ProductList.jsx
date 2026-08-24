import React, { useState } from 'react'
import ProductCard from './ProductCard'

function ProductList({ products }) {
  // State for showing/hiding products
  const [showProducts, setShowProducts] = useState(true)
  
  // State for selected product
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Toggle product visibility
  const handleToggleProducts = () => {
    setShowProducts(!showProducts)
  }

  // Handle product selection
  const handleSelectProduct = (product) => {
    setSelectedProduct(product)
  }

  return (
    <div className="product-list-container">
      {/* Toggle Button */}
      <div className="controls">
        <button 
          className="btn-toggle-products" 
          onClick={handleToggleProducts}
        >
          {showProducts ? '🙈 Hide Products' : '👁️ Show Products'}
        </button>
      </div>

      {/* Selected Product Display */}
      <div className="selected-product">
        <h3>📌 Selected Product</h3>
        {selectedProduct ? (
          <div className="selected-product-info">
            <span className="selected-name">{selectedProduct.name}</span>
            <span className="selected-price">${selectedProduct.price}</span>
          </div>
        ) : (
          <p className="no-selection">❌ No product selected</p>
        )}
      </div>

      {/* Product Grid */}
      {showProducts ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onSelect={handleSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="hidden-message">
          <div className="hidden-icon">🔒</div>
          <p>Products are hidden</p>
          <span className="hidden-subtext">Click "Show Products" to view</span>
        </div>
      )}

      {/* Product Count */}
      {showProducts && (
        <div className="product-count">
          <span>📊 Showing {products.length} products</span>
        </div>
      )}
    </div>
  )
}

export default ProductList