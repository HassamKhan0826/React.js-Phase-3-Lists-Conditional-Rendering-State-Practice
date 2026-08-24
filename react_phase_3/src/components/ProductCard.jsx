import React from 'react'

function ProductCard({ product, onSelect }) {
  // Handle select button click
  const handleSelect = () => {
    onSelect(product)
  }

  // Get emoji based on product name
  const getProductEmoji = (name) => {
    const emojis = {
      'Laptop': '💻',
      'Headphones': '🎧',
      'Keyboard': '⌨️'
    }
    return emojis[name] || '📦'
  }

  return (
    <div className="product-card">
      <div className="product-icon">{getProductEmoji(product.name)}</div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price}</p>
      </div>
      <button 
        className="btn-select" 
        onClick={handleSelect}
      >
        Select
      </button>
    </div>
  )
}

export default ProductCard